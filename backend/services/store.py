"""Supabase persistence — save and retrieve report data."""

import logging
from datetime import date, datetime
from typing import Optional, Dict, List, Any

from models.schemas import ReportAnalysis

logger = logging.getLogger(__name__)

DEFAULT_CLINIC = "a1b2c3d4-0000-0000-0000-000000000001"
DATE_FMTS = ["%d/%m/%Y", "%d %b %Y", "%Y-%m-%d", "%d-%m-%Y", "%B %d, %Y", "%d/%m/%y"]


def _parse_date(s: str) -> Optional[str]:
    if not s:
        return None
    for fmt in DATE_FMTS:
        try:
            return datetime.strptime(s.strip(), fmt).date().isoformat()
        except ValueError:
            pass
    return None


def _db():
    from db.client import get_client
    return get_client()


def _get_or_create_patient(db, name: str, age: int = 0, sex: str = "") -> str:
    rows = db.table("patients").select("id").eq("full_name", name).execute()
    if rows.data:
        return rows.data[0]["id"]
    dob = f"{date.today().year - age}-01-01" if age else None
    r = db.table("patients").insert({
        "clinic_id": DEFAULT_CLINIC,
        "full_name": name,
        "dob": dob,
        "sex": sex or None,
    }).execute()
    return r.data[0]["id"]


# ── Trajectory computation ────────────────────────────────────────────────────

def _compute_trajectory(points: list) -> Optional[Dict]:
    """
    Compute trend direction and projected breach for a biomarker time series.

    Returns a dict with:
      direction     : RISING | FALLING | STABLE
      assessment    : WORSENING | NORMALIZING | AT_RISK | STABLE
      pct_change    : total % change first→last
      slope_per_month: linear regression slope (units/month)
      days_to_breach: days until ref boundary breach at current slope, or None
      months_to_breach: same in months, or None
      alert_severity: critical | high | warning | None
      alert_message : human-readable trajectory description
    """
    valid = [(p["date"], p["value"]) for p in points if p["value"] is not None and p["date"]]
    if len(valid) < 2:
        return None

    # Parse dates → days from first report
    try:
        base = datetime.fromisoformat(valid[0][0])
        xs = [(datetime.fromisoformat(d) - base).days for d, _ in valid]
        ys = [v for _, v in valid]
    except (ValueError, TypeError):
        return None

    total_days = xs[-1] - xs[0]
    if total_days == 0:
        return None  # all readings on same day

    # ── Linear regression (slope in units/day) ──────────────────────────────
    n = len(xs)
    xm = sum(xs) / n
    ym = sum(ys) / n
    num = sum((xs[i] - xm) * (ys[i] - ym) for i in range(n))
    den = sum((xs[i] - xm) ** 2 for i in range(n)) or 1
    slope_per_day   = num / den
    slope_per_month = slope_per_day * 30.44

    first_val = ys[0]
    last_val  = ys[-1]
    pct_change = (last_val - first_val) / abs(first_val) * 100 if first_val else 0

    direction = (
        "STABLE" if abs(pct_change) < 5
        else "RISING" if pct_change > 0
        else "FALLING"
    )

    last_pt  = points[-1]
    status   = last_pt.get("status", "NORMAL")
    ref_low  = last_pt.get("ref_low")
    ref_high = last_pt.get("ref_high")

    # ── Assessment ───────────────────────────────────────────────────────────
    assessment = "STABLE"
    if status == "HIGH" and direction == "RISING":
        assessment = "WORSENING"
    elif status == "LOW" and direction == "FALLING":
        assessment = "WORSENING"
    elif status in ("HIGH", "LOW") and direction not in ("STABLE",):
        # Abnormal but moving back toward normal
        if (status == "HIGH" and direction == "FALLING") or (status == "LOW" and direction == "RISING"):
            assessment = "NORMALIZING"
    elif status == "NORMAL" and direction != "STABLE":
        assessment = "STABLE"  # default; may upgrade to AT_RISK below

    # ── Days to breach ───────────────────────────────────────────────────────
    days_to_breach = None
    breach_direction = None

    if slope_per_day > 0 and ref_high is not None and last_val < ref_high:
        d = (ref_high - last_val) / slope_per_day
        if 0 < d <= 365:
            days_to_breach = d
            breach_direction = "HIGH"

    elif slope_per_day < 0 and ref_low is not None and last_val > ref_low:
        d = (ref_low - last_val) / slope_per_day  # positive because slope < 0
        if 0 < d <= 365:
            days_to_breach = d
            breach_direction = "LOW"

    if days_to_breach is not None and status == "NORMAL":
        assessment = "AT_RISK"

    months_to_breach = round(days_to_breach / 30.44, 1) if days_to_breach else None

    # ── Alert severity ────────────────────────────────────────────────────────
    alert_severity = None
    if assessment == "WORSENING":
        alert_severity = "critical" if abs(pct_change) >= 50 else "high"
    elif assessment == "AT_RISK":
        if days_to_breach is not None:
            alert_severity = "high" if days_to_breach < 30 else "warning"

    # ── Alert message ─────────────────────────────────────────────────────────
    months_span = round(total_days / 30.44, 1)
    direction_word = "risen" if direction == "RISING" else "fallen"

    if assessment == "WORSENING":
        msg = (
            f"Has {direction_word} {abs(pct_change):.0f}% over {months_span} months "
            f"({first_val:.2g} → {last_val:.2g} {last_pt.get('unit', '')}). "
            f"Currently {status} and trending further from normal."
        )
    elif assessment == "NORMALIZING":
        msg = (
            f"Improving — {direction_word} {abs(pct_change):.0f}% over {months_span} months "
            f"({first_val:.2g} → {last_val:.2g} {last_pt.get('unit', '')}). "
            f"Trending toward normal range."
        )
    elif assessment == "AT_RISK":
        msg = (
            f"Currently normal but {direction_word} {abs(pct_change):.0f}% over {months_span} months. "
            f"Projected to breach {breach_direction} limit in ~{months_to_breach} months "
            f"at current rate."
        )
    else:
        msg = (
            f"Stable over {months_span} months "
            f"({pct_change:+.1f}% change, {first_val:.2g} → {last_val:.2g})."
        )

    return {
        "direction":        direction,
        "assessment":       assessment,
        "pct_change":       round(pct_change, 1),
        "slope_per_month":  round(slope_per_month, 5),
        "days_to_breach":   round(days_to_breach) if days_to_breach else None,
        "months_to_breach": months_to_breach,
        "alert_severity":   alert_severity,
        "alert_message":    msg,
    }


# ── Save ──────────────────────────────────────────────────────────────────────

def save_report(analysis: ReportAnalysis) -> Optional[str]:
    """Persist full analysis to Supabase. Returns report UUID or None on error."""
    try:
        db = _db()
    except Exception as e:
        logger.warning(f"Supabase unavailable, skipping persist: {e}")
        return None

    try:
        pat = analysis.patient or {}
        pid = _get_or_create_patient(
            db,
            pat.get("name", "Unknown"),
            pat.get("age", 0),
            pat.get("sex", ""),
        )

        rpt = db.table("lab_reports").insert({
            "patient_id":     pid,
            "clinic_id":      DEFAULT_CLINIC,
            "lab_name":       analysis.lab_name or None,
            "patient_id_lab": analysis.patient_id_lab or None,
            "report_date":    _parse_date(analysis.report_date),
            "ocr_status":     "done",
        }).execute()
        report_id = rpt.data[0]["id"]

        if analysis.biomarkers:
            db.table("biomarker_records").insert([{
                "report_id":  report_id,
                "patient_id": pid,
                "test_name":  b.name,
                "test_group": b.group,
                "value":      b.value,
                "unit":       b.unit,
                "ref_low":    b.ref_low,
                "ref_high":   b.ref_high,
                "ref_text":   b.ref_text or None,
                "status":     b.status.value,
            } for b in analysis.biomarkers]).execute()

        if analysis.risk_scores:
            db.table("risk_assessments").insert([{
                "report_id":  report_id,
                "patient_id": pid,
                "disease_cat": r.category,
                "risk_score":  r.score,
                "risk_label":  r.label,
                "shap_json":   [s.model_dump() for s in r.shap],
            } for r in analysis.risk_scores]).execute()

        if analysis.alerts:
            db.table("alerts").insert([{
                "patient_id":     pid,
                "clinic_id":      DEFAULT_CLINIC,
                "report_id":      report_id,
                "biomarker_name": a.marker,
                "trigger_value":  a.value,
                "unit":           a.unit,
                "severity":       a.severity.value,
                "title":          a.title,
                "detail":         a.detail,
                "system_tag":     a.system,
            } for a in analysis.alerts]).execute()

        logger.info(f"Saved report {report_id} for patient {pid}")
        return report_id

    except Exception as e:
        logger.error(f"save_report failed: {e}")
        return None


# ── Trends ────────────────────────────────────────────────────────────────────

_SEVERITY_ORDER = {"critical": 0, "high": 1, "warning": 2, None: 3}


def get_patient_trends(patient_name: str) -> Dict:
    """
    Return all biomarker readings with trajectory analysis.

    Response shape:
      patient        : {id, full_name, sex}
      report_count   : int
      reports        : [{id, report_date, lab_name}]   ← timeline
      trends         : {
        "<name>": {
          points     : [{date, value, status, unit, ref_low, ref_high}],
          trajectory : {direction, assessment, pct_change, slope_per_month,
                        days_to_breach, months_to_breach, alert_severity, alert_message}
                        | None
        }
      }
      trajectory_alerts : [{name, current_value, unit, trajectory}]  ← sorted by severity
    """
    try:
        db = _db()
    except Exception as e:
        return {"error": str(e), "patient": None, "trends": {}, "trajectory_alerts": [], "report_count": 0}

    rows = db.table("patients").select("id,full_name,sex").eq("full_name", patient_name).execute()
    if not rows.data:
        return {"patient": None, "trends": {}, "trajectory_alerts": [], "report_count": 0}

    patient = rows.data[0]
    pid = patient["id"]

    reports = (
        db.table("lab_reports")
        .select("id,report_date,lab_name")
        .eq("patient_id", pid)
        .order("report_date", desc=False)
        .execute()
    )
    date_by_id   = {r["id"]: r["report_date"] for r in reports.data}
    labname_by_id = {r["id"]: r["lab_name"] for r in reports.data}

    bm_rows = (
        db.table("biomarker_records")
        .select("test_name,test_group,value,unit,ref_low,ref_high,status,report_id")
        .eq("patient_id", pid)
        .execute()
    )

    # Group biomarkers by name
    raw: Dict[str, List] = {}
    for row in bm_rows.data:
        name = row["test_name"]
        if name not in raw:
            raw[name] = []
        raw[name].append({
            "date":     date_by_id.get(row["report_id"]),
            "lab_name": labname_by_id.get(row["report_id"]),
            "value":    float(row["value"]) if row["value"] is not None else None,
            "status":   row["status"],
            "unit":     row["unit"],
            "ref_low":  float(row["ref_low"])  if row["ref_low"]  is not None else None,
            "ref_high": float(row["ref_high"]) if row["ref_high"] is not None else None,
        })

    for name in raw:
        raw[name].sort(key=lambda x: x["date"] or "")

    # Compute trajectory for each biomarker
    trends: Dict[str, Any] = {}
    trajectory_alerts = []

    for name, points in raw.items():
        traj = _compute_trajectory(points) if len(points) >= 2 else None
        trends[name] = {"points": points, "trajectory": traj}

        if traj and traj["alert_severity"]:
            trajectory_alerts.append({
                "name":          name,
                "current_value": points[-1]["value"],
                "unit":          points[-1]["unit"],
                "trajectory":    traj,
            })

    # Sort alerts: critical → high → warning
    trajectory_alerts.sort(key=lambda a: _SEVERITY_ORDER.get(a["trajectory"]["alert_severity"], 3))

    return {
        "patient":           patient,
        "report_count":      len(reports.data),
        "reports":           [{"id": r["id"], "report_date": r["report_date"], "lab_name": r["lab_name"]} for r in reports.data],
        "trends":            trends,
        "trajectory_alerts": trajectory_alerts,
    }
