import { useState, useEffect } from 'react';
import { C } from '../../lib/tokens.js';
import { getPatientTrends } from '../../api.js';

// ── Constants ─────────────────────────────────────────────────────────────────

const STATUS_CLR = { HIGH: '#DC2626', LOW: '#D97706', NORMAL: '#10B981' };

const ASSESS_META = {
  WORSENING:   { label: 'Worsening',   bg: 'rgba(220,38,38,0.15)',   clr: '#DC2626', icon: '↑' },
  AT_RISK:     { label: 'At Risk',     bg: 'rgba(245,158,11,0.15)',  clr: '#F59E0B', icon: '⚠' },
  NORMALIZING: { label: 'Improving',   bg: 'rgba(16,185,129,0.12)',  clr: '#10B981', icon: '↓' },
  STABLE:      { label: 'Stable',      bg: 'rgba(100,116,139,0.12)', clr: '#94A3B8', icon: '→' },
};

const SEV_META = {
  critical: { bg: 'rgba(220,38,38,0.1)',  border: 'rgba(220,38,38,0.3)',  clr: '#FCA5A5', dot: '#DC2626' },
  high:     { bg: 'rgba(220,38,38,0.07)', border: 'rgba(220,38,38,0.2)',  clr: '#FCA5A5', dot: '#EF4444' },
  warning:  { bg: 'rgba(245,158,11,0.08)',border: 'rgba(245,158,11,0.25)',clr: '#FDE68A', dot: '#F59E0B' },
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function fmtDate(d) {
  if (!d) return '';
  const dt = new Date(d);
  return isNaN(dt) ? d : dt.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
}

function linReg(points) {
  const valid = points.filter(p => p.value != null && p.date);
  if (valid.length < 2) return null;
  const ms = valid.map(p => new Date(p.date).getTime() / (1000 * 60 * 60 * 24 * 30.44));
  const vs = valid.map(p => p.value);
  const n  = ms.length;
  const mx = ms.reduce((a, b) => a + b) / n;
  const my = vs.reduce((a, b) => a + b) / n;
  const num = ms.reduce((s, x, i) => s + (x - mx) * (vs[i] - my), 0);
  const den = ms.reduce((s, x) => s + (x - mx) ** 2, 0) || 1;
  const slope = num / den;
  return { slope, intercept: my - slope * mx, ms, vs };
}

// ── SparkChart ────────────────────────────────────────────────────────────────

function SparkChart({ name, points, assessment }) {
  if (!points?.length) return null;
  const W = 320, H = 100;
  const PAD = { t: 8, r: 10, b: 24, l: 40 };
  const iW = W - PAD.l - PAD.r;
  const iH = H - PAD.t - PAD.b;

  const vals     = points.map(p => p.value).filter(v => v != null);
  const refLows  = points.map(p => p.ref_low).filter(v => v != null);
  const refHighs = points.map(p => p.ref_high).filter(v => v != null);
  const all      = [...vals, ...refLows, ...refHighs];
  if (!all.length) return null;

  const pad   = (Math.max(...all) - Math.min(...all)) * 0.25 || 1;
  const minV  = Math.min(...all) - pad;
  const maxV  = Math.max(...all) + pad;
  const span  = maxV - minV || 1;

  const n    = points.length;
  const xOf  = i => PAD.l + (n > 1 ? (i / (n - 1)) * iW : iW / 2);
  const yOf  = v => PAD.t + iH - ((v - minV) / span) * iH;

  const refLow  = refLows[0]  ?? null;
  const refHigh = refHighs[0] ?? null;

  const valid   = points.filter(p => p.value != null);
  const pathD   = valid.map((p, i) =>
    `${i === 0 ? 'M' : 'L'}${xOf(points.indexOf(p)).toFixed(1)},${yOf(p.value).toFixed(1)}`
  ).join(' ');

  // Regression line
  const reg = linReg(points);
  let regPath = null;
  if (reg && n > 1) {
    const x0 = reg.ms[0], xN = reg.ms[reg.ms.length - 1];
    const y0 = reg.slope * x0 + reg.intercept;
    const yN = reg.slope * xN + reg.intercept;
    regPath = `M${xOf(0).toFixed(1)},${yOf(y0).toFixed(1)} L${xOf(n - 1).toFixed(1)},${yOf(yN).toFixed(1)}`;
  }

  const trendClr = assessment === 'WORSENING' ? '#EF4444'
                 : assessment === 'AT_RISK'   ? '#F59E0B'
                 : assessment === 'NORMALIZING' ? '#10B981'
                 : '#60A5FA';

  const gradId = `g_${name.replace(/[^a-z0-9]/gi, '_')}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={trendClr} stopOpacity="0.3" />
          <stop offset="100%" stopColor={trendClr} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Y-axis */}
      <line x1={PAD.l} y1={PAD.t} x2={PAD.l} y2={PAD.t + iH} stroke="#1E293B" strokeWidth={0.75} />

      {/* Ref band */}
      {refLow != null && refHigh != null && (
        <rect x={PAD.l} y={yOf(refHigh)} width={iW}
          height={Math.max(yOf(refLow) - yOf(refHigh), 0)}
          fill="#10B981" opacity={0.08}
        />
      )}
      {refLow  != null && <line x1={PAD.l} y1={yOf(refLow)}  x2={PAD.l + iW} y2={yOf(refLow)}  stroke="#10B981" strokeWidth={0.7} strokeDasharray="4,3" opacity={0.5} />}
      {refHigh != null && <line x1={PAD.l} y1={yOf(refHigh)} x2={PAD.l + iW} y2={yOf(refHigh)} stroke="#10B981" strokeWidth={0.7} strokeDasharray="4,3" opacity={0.5} />}

      {/* Area under data line */}
      {valid.length > 1 && (
        <path
          d={`${pathD} L${xOf(points.indexOf(valid[valid.length - 1])).toFixed(1)},${(PAD.t + iH).toFixed(1)} L${PAD.l.toFixed(1)},${(PAD.t + iH).toFixed(1)} Z`}
          fill={`url(#${gradId})`}
        />
      )}

      {/* Data line */}
      {valid.length > 1 && (
        <path d={pathD} fill="none" stroke={trendClr} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" opacity={0.9} />
      )}

      {/* Regression trend line */}
      {regPath && n > 2 && (
        <path d={regPath} fill="none" stroke={trendClr} strokeWidth={1} strokeDasharray="5,3" opacity={0.5} />
      )}

      {/* Data dots */}
      {points.map((p, i) => p.value != null && (
        <circle key={i} cx={xOf(i)} cy={yOf(p.value)} r={4}
          fill={STATUS_CLR[p.status] || '#60A5FA'}
          stroke="#0F172A" strokeWidth={1.5}
        />
      ))}

      {/* Date labels */}
      {points.map((p, i) => (
        <text key={i} x={xOf(i)} y={H - 4} textAnchor="middle" fontSize={8} fill="#475569">
          {fmtDate(p.date)}
        </text>
      ))}

      {/* Y labels */}
      {[minV + pad * 0.5, (minV + maxV) / 2, maxV - pad * 0.5].map((v, i) => (
        <text key={i} x={PAD.l - 4} y={yOf(v) + 3} textAnchor="end" fontSize={7.5} fill="#475569">
          {v.toFixed(1)}
        </text>
      ))}
    </svg>
  );
}

// ── Trajectory alert banner ───────────────────────────────────────────────────

function AlertBanner({ alerts }) {
  if (!alerts?.length) return null;
  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: '#DC2626', textTransform: 'uppercase', marginBottom: 10 }}>
        Trajectory Alerts — {alerts.length} biomarker{alerts.length > 1 ? 's' : ''} need attention
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {alerts.map((a, i) => {
          const sev = SEV_META[a.trajectory.alert_severity] || SEV_META.warning;
          return (
            <div key={i} style={{ background: sev.bg, border: `1px solid ${sev.border}`, borderLeft: `3px solid ${sev.dot}`, borderRadius: 10, padding: '12px 16px', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: sev.dot, flexShrink: 0, marginTop: 5 }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: sev.clr }}>{a.name}</span>
                  <span style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 700, color: sev.clr }}>
                    {a.current_value?.toFixed(2)} {a.unit}
                  </span>
                  <AssessBadge assessment={a.trajectory.assessment} />
                  {a.trajectory.months_to_breach && (
                    <span style={{ fontSize: 11, color: '#F59E0B', background: 'rgba(245,158,11,0.12)', padding: '2px 8px', borderRadius: 4 }}>
                      ~{a.trajectory.months_to_breach}mo to breach
                    </span>
                  )}
                </div>
                <div style={{ fontSize: 12, color: '#CBD5E1', lineHeight: 1.6 }}>{a.trajectory.alert_message}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Biomarker card ────────────────────────────────────────────────────────────

function AssessBadge({ assessment }) {
  const m = ASSESS_META[assessment] || ASSESS_META.STABLE;
  return (
    <span style={{ fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 4, background: m.bg, color: m.clr, letterSpacing: 0.3 }}>
      {m.icon} {m.label}
    </span>
  );
}

function BmCard({ name, entry, idx }) {
  const { points, trajectory: traj } = entry;
  const latest = points[points.length - 1];
  const first  = points[0];
  const assess = traj?.assessment || 'STABLE';
  const accMeta = ASSESS_META[assess];
  const borderClr = assess === 'WORSENING' ? '#EF4444'
                  : assess === 'AT_RISK'   ? '#F59E0B'
                  : assess === 'NORMALIZING' ? '#10B981'
                  : C.border;

  return (
    <div style={{
      background: C.surface, border: `1px solid ${C.border}`,
      borderLeft: `3px solid ${borderClr}`, borderRadius: 12,
      padding: '14px 16px',
      animation: `fadeUp .25s ease ${Math.min(idx * 0.04, 0.3)}s both`,
    }}>
      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8, gap: 8 }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.t1 }}>{name}</div>
          <div style={{ fontSize: 10, color: C.t3, marginTop: 1 }}>
            {points.length} report{points.length !== 1 ? 's' : ''}
            {traj ? ` · ${Math.round(Math.abs(traj.pct_change))}% total change` : ''}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
          <span style={{ fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 4, background: `${STATUS_CLR[latest.status]}18`, color: STATUS_CLR[latest.status] }}>
            {latest.status}
          </span>
          {traj && <AssessBadge assessment={assess} />}
        </div>
      </div>

      {/* Value + change */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
        <span style={{ fontSize: 24, fontWeight: 900, color: STATUS_CLR[latest.status], lineHeight: 1 }}>
          {latest.value?.toFixed(2)}
        </span>
        <span style={{ fontSize: 11, color: C.t3 }}>{latest.unit}</span>
        {traj && traj.direction !== 'STABLE' && (
          <span style={{ fontSize: 11, fontWeight: 700, color: accMeta.clr, marginLeft: 'auto' }}>
            {traj.direction === 'RISING' ? '↑' : '↓'} {Math.abs(traj.pct_change).toFixed(1)}%
          </span>
        )}
      </div>

      {/* Chart */}
      <SparkChart name={name} points={points} assessment={assess} />

      {/* Footer: ref range + breach warning */}
      <div style={{ marginTop: 8, paddingTop: 8, borderTop: `1px solid ${C.border}` }}>
        {latest.ref_low != null && latest.ref_high != null && (
          <div style={{ fontSize: 9, color: C.t3, marginBottom: traj?.days_to_breach ? 5 : 0 }}>
            Ref: {latest.ref_low} – {latest.ref_high} {latest.unit}
          </div>
        )}
        {traj?.days_to_breach && (
          <div style={{ fontSize: 10, color: '#F59E0B', fontWeight: 600 }}>
            ⚠ Projected breach in ~{traj.months_to_breach} months at current rate
          </div>
        )}
        {traj?.assessment === 'NORMALIZING' && (
          <div style={{ fontSize: 10, color: '#10B981', fontWeight: 600 }}>
            ✓ Trending toward normal
          </div>
        )}
      </div>
    </div>
  );
}

// ── Report timeline strip ─────────────────────────────────────────────────────

function TimelineStrip({ reports }) {
  if (!reports?.length) return null;
  return (
    <div style={{ marginBottom: 28, overflowX: 'auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 0, minWidth: 'max-content', paddingBottom: 4 }}>
        {reports.map((r, i) => (
          <div key={r.id} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: C.blue, margin: '0 auto 6px', border: `2px solid ${C.blueB}` }} />
              <div style={{ fontSize: 10, fontWeight: 700, color: C.t1 }}>{fmtDate(r.report_date)}</div>
              <div style={{ fontSize: 9, color: C.t3, maxWidth: 80, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.lab_name || 'Lab'}</div>
            </div>
            {i < reports.length - 1 && (
              <div style={{ width: 40, height: 1, background: C.border2, margin: '0 4px', marginBottom: 12 }} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Single reading row ────────────────────────────────────────────────────────

function SingleRow({ name, point }) {
  return (
    <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, padding: '9px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 7, height: 7, borderRadius: '50%', background: STATUS_CLR[point.status] || '#94A3B8', flexShrink: 0 }} />
      <div style={{ flex: 1, fontSize: 11, color: C.t2 }}>{name}</div>
      <div style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 700, color: STATUS_CLR[point.status] }}>
        {point.value?.toFixed(2)}{' '}
        <span style={{ fontSize: 9, fontWeight: 400, color: C.t3 }}>{point.unit}</span>
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

const ASSESS_SORT = { WORSENING: 0, AT_RISK: 1, NORMALIZING: 2, STABLE: 3 };

export default function TrendsTab({ patientName, demoTrends }) {
  const [data,    setData]    = useState(demoTrends || null);
  const [loading, setLoading] = useState(!demoTrends);
  const [error,   setError]   = useState('');

  useEffect(() => {
    if (demoTrends) { setData(demoTrends); setLoading(false); return; }
    if (!patientName) { setLoading(false); return; }
    setLoading(true); setError('');
    getPatientTrends(patientName)
      .then(d => { setData(d); setLoading(false); })
      .catch(e => { setError(e.message); setLoading(false); });
  }, [patientName, demoTrends]);

  if (loading) return (
    <div style={{ padding: '48px 28px', display: 'flex', alignItems: 'center', gap: 10, color: C.t3, fontSize: 13 }}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ animation: 'spin 1s linear infinite', flexShrink: 0 }}>
        <circle cx="8" cy="8" r="6" stroke={C.border2} strokeWidth="2" />
        <path d="M8 2a6 6 0 016 6" stroke={C.blue} strokeWidth="2" strokeLinecap="round" />
      </svg>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      Loading longitudinal data from Supabase…
    </div>
  );

  if (error) return (
    <div style={{ padding: '28px', maxWidth: 560 }}>
      <div style={{ background: 'rgba(220,38,38,0.07)', border: '1px solid rgba(220,38,38,0.2)', borderRadius: 10, padding: '16px 18px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#FCA5A5', marginBottom: 4 }}>Could not load trends</div>
        <div style={{ fontSize: 12, color: '#CBD5E1' }}>{error}</div>
        <div style={{ fontSize: 11, color: C.t3, marginTop: 8 }}>
          Make sure the Supabase schema is deployed and the backend is running with valid credentials.
        </div>
      </div>
    </div>
  );

  if (!data?.trends || Object.keys(data.trends).length === 0) return (
    <div style={{ padding: '48px 28px', color: C.t3, fontSize: 13 }}>
      {data?.patient === null
        ? `Patient "${patientName}" not found in database — upload a report first.`
        : 'No biomarker records found. Upload at least one report to start tracking.'}
    </div>
  );

  // Split into trended (2+ points) and single
  const allEntries  = Object.entries(data.trends);
  const trended     = allEntries
    .filter(([, e]) => e.points.length >= 2)
    .sort(([, a], [, b]) => {
      const sa = ASSESS_SORT[a.trajectory?.assessment || 'STABLE'];
      const sb = ASSESS_SORT[b.trajectory?.assessment || 'STABLE'];
      return sa - sb;
    });
  const singleOnly  = allEntries.filter(([, e]) => e.points.length === 1);

  const worsening   = trended.filter(([, e]) => e.trajectory?.assessment === 'WORSENING').length;
  const atRisk      = trended.filter(([, e]) => e.trajectory?.assessment === 'AT_RISK').length;
  const normalizing = trended.filter(([, e]) => e.trajectory?.assessment === 'NORMALIZING').length;

  return (
    <div style={{ padding: '24px 28px' }}>

      {/* Header ── */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20, gap: 16 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: C.t1 }}>Longitudinal Tracking</div>
          <div style={{ fontSize: 12, color: C.t3, marginTop: 3, lineHeight: 1.7 }}>
            {data.report_count} report{data.report_count !== 1 ? 's' : ''} ·
            {' '}{Object.keys(data.trends).length} biomarkers tracked · {patientName}
          </div>
        </div>
        {/* Summary chips */}
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', flexShrink: 0 }}>
          {worsening > 0   && <span style={{ fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 6, background: 'rgba(220,38,38,0.12)', color: '#FCA5A5' }}>{worsening} Worsening</span>}
          {atRisk > 0      && <span style={{ fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 6, background: 'rgba(245,158,11,0.12)', color: '#FDE68A' }}>{atRisk} At Risk</span>}
          {normalizing > 0 && <span style={{ fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 6, background: 'rgba(16,185,129,0.1)', color: '#6EE7B7' }}>{normalizing} Improving</span>}
          <span style={{ fontSize: 10, fontWeight: 700, padding: '4px 10px', borderRadius: 6, background: 'rgba(16,185,129,0.08)', color: '#10B981', border: '1px solid rgba(16,185,129,0.2)' }}>
            {demoTrends ? 'Demo' : 'Supabase ✓'}
          </span>
        </div>
      </div>

      {/* Report timeline ── */}
      {data.reports?.length > 1 && <TimelineStrip reports={data.reports} />}

      {/* Trajectory alert panel ── */}
      <AlertBanner alerts={data.trajectory_alerts} />

      {/* Trended biomarkers ── */}
      {trended.length > 0 && (
        <>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: C.t3, textTransform: 'uppercase', marginBottom: 12 }}>
            Tracked across reports ({trended.length})
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12, marginBottom: 32 }}>
            {trended.map(([name, entry], idx) => (
              <BmCard key={name} name={name} entry={entry} idx={idx} />
            ))}
          </div>
        </>
      )}

      {/* Single readings ── */}
      {singleOnly.length > 0 && (
        <>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: C.t3, textTransform: 'uppercase', marginBottom: 10 }}>
            Single reading — upload more reports to see trends ({singleOnly.length})
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 6 }}>
            {singleOnly.map(([name, entry]) => (
              <SingleRow key={name} name={name} point={entry.points[0]} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
