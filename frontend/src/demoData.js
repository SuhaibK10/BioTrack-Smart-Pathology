// Demo data — anonymized sample blood test reports (Jun 2022, Sep 2024, May 2026)

// Sep 2024 (TATA 1mg) — used for trend arrows on the Overview tab
export const DEMO_PREVIOUS = {
  report_date: "10 Sep 2024",
  biomarkers: [
    { name: "T3",          value: 1.19  },
    { name: "T4",          value: 9.2   },
    { name: "TSH",         value: 2.774 },
    { name: "Vitamin D",   value: 31.7  },
    { name: "Vitamin B12", value: 218.0 },
  ],
};

// May 2026 (TATA 1mg) — full comprehensive report used as main DEMO_ANALYSIS
export const DEMO_ANALYSIS = {
  patient:        { name: "Demo Patient", age: 23, sex: "Male" },
  lab_name:       "TATA 1mg Labs, Okhla",
  report_date:    "20 May 2026",
  patient_id_lab: "DEMO-0001",
  stats:          { total: 52, abnormal: 12, critical_flags: 1, systems_reviewed: 8 },

  biomarkers: [
    // CBC
    { name: "Hemoglobin",           value: 15.2,   unit: "g/dL",     ref_low: 13.0,  ref_high: 17.0,  status: "NORMAL", group: "CBC" },
    { name: "RBC",                  value: 5.18,   unit: "10⁶/μL",   ref_low: 4.5,   ref_high: 5.5,   status: "NORMAL", group: "CBC" },
    { name: "HCT",                  value: 44.3,   unit: "%",         ref_low: 40,    ref_high: 50,    status: "NORMAL", group: "CBC" },
    { name: "MCV",                  value: 85.6,   unit: "fL",        ref_low: 76,    ref_high: 96,    status: "NORMAL", group: "CBC" },
    { name: "MCH",                  value: 29.3,   unit: "pg",        ref_low: 27,    ref_high: 32,    status: "NORMAL", group: "CBC" },
    { name: "MCHC",                 value: 34.2,   unit: "g/dL",      ref_low: 30,    ref_high: 36,    status: "NORMAL", group: "CBC" },
    { name: "RDW-CV",               value: 15.2,   unit: "%",         ref_low: 11.5,  ref_high: 14.0,  status: "HIGH",   group: "CBC" },
    { name: "WBC",                  value: 6.31,   unit: "10³/μL",    ref_low: 4.0,   ref_high: 10.0,  status: "NORMAL", group: "CBC" },
    { name: "Neutrophils",          value: 38.3,   unit: "%",         ref_low: 40,    ref_high: 80,    status: "LOW",    group: "CBC" },
    { name: "Lymphocytes",          value: 53.0,   unit: "%",         ref_low: 20,    ref_high: 40,    status: "HIGH",   group: "CBC" },
    { name: "Monocytes",            value: 7.4,    unit: "%",         ref_low: 2,     ref_high: 10,    status: "NORMAL", group: "CBC" },
    { name: "ANC",                  value: 2.42,   unit: "10³/μL",    ref_low: 1.8,   ref_high: 7.7,   status: "NORMAL", group: "CBC" },
    { name: "ALC",                  value: 3.34,   unit: "10³/μL",    ref_low: 1.0,   ref_high: 3.0,   status: "HIGH",   group: "CBC" },
    { name: "AMC",                  value: 0.47,   unit: "10³/μL",    ref_low: 0.2,   ref_high: 1.0,   status: "NORMAL", group: "CBC" },
    { name: "AEC",                  value: 0.08,   unit: "10³/μL",    ref_low: 0.02,  ref_high: 0.5,   status: "NORMAL", group: "CBC" },
    { name: "ABC",                  value: 0.01,   unit: "10³/μL",    ref_low: 0.02,  ref_high: 0.1,   status: "LOW",    group: "CBC" },
    { name: "Platelet Count",       value: 156,    unit: "10³/μL",    ref_low: 150,   ref_high: 410,   status: "NORMAL", group: "CBC" },
    { name: "MPV",                  value: 12.3,   unit: "fL",        ref_low: 6.5,   ref_high: 12.0,  status: "HIGH",   group: "CBC" },
    { name: "PDW",                  value: 25.1,   unit: "%",         ref_low: 9,     ref_high: 17,    status: "HIGH",   group: "CBC" },
    // Inflammatory
    { name: "ESR",                  value: 5,      unit: "mm/hr",     ref_low: 0,     ref_high: 15,    status: "NORMAL", group: "Inflammatory Markers" },
    // Iron Studies
    { name: "Ferritin",             value: 109.9,  unit: "ng/mL",     ref_low: 12,    ref_high: 300,   status: "NORMAL", group: "Iron Studies" },
    { name: "Iron Serum",           value: 114,    unit: "μg/dL",     ref_low: 49,    ref_high: 181,   status: "NORMAL", group: "Iron Studies" },
    { name: "TIBC",                 value: 287,    unit: "μg/dL",     ref_low: 250,   ref_high: 370,   status: "NORMAL", group: "Iron Studies" },
    { name: "Transferrin Saturation", value: 39.72, unit: "%",        ref_low: 20,    ref_high: 50,    status: "NORMAL", group: "Iron Studies" },
    // Diabetes
    { name: "HbA1c",                value: 5.3,    unit: "%",         ref_low: 4.0,   ref_high: 5.6,   status: "NORMAL", group: "Diabetes Profile" },
    { name: "Fasting Glucose",      value: 70,     unit: "mg/dL",     ref_low: 70,    ref_high: 99,    status: "NORMAL", group: "Diabetes Profile" },
    // Kidney
    { name: "Creatinine",           value: 0.95,   unit: "mg/dL",     ref_low: 0.7,   ref_high: 1.3,   status: "NORMAL", group: "Kidney Function" },
    { name: "Uric Acid",            value: 5.8,    unit: "mg/dL",     ref_low: 3.5,   ref_high: 7.2,   status: "NORMAL", group: "Kidney Function" },
    { name: "Sodium",               value: 143,    unit: "mEq/L",     ref_low: 136,   ref_high: 145,   status: "NORMAL", group: "Kidney Function" },
    { name: "Potassium",            value: 4.92,   unit: "mEq/L",     ref_low: 3.5,   ref_high: 5.1,   status: "NORMAL", group: "Kidney Function" },
    { name: "BUN",                  value: 13,     unit: "mg/dL",     ref_low: 9,     ref_high: 23,    status: "NORMAL", group: "Kidney Function" },
    { name: "Urea",                 value: 27.82,  unit: "mg/dL",     ref_low: 19.3,  ref_high: 49.2,  status: "NORMAL", group: "Kidney Function" },
    { name: "Chloride",             value: 104,    unit: "mmol/L",    ref_low: 98,    ref_high: 107,   status: "NORMAL", group: "Kidney Function" },
    // Lipid
    { name: "Total Cholesterol",    value: 129,    unit: "mg/dL",     ref_low: 0,     ref_high: 199,   status: "NORMAL", group: "Lipid Profile" },
    { name: "Triglycerides",        value: 136,    unit: "mg/dL",     ref_low: 0,     ref_high: 149,   status: "NORMAL", group: "Lipid Profile" },
    { name: "HDL",                  value: 38,     unit: "mg/dL",     ref_low: 39.5,  ref_high: 999,   status: "LOW",    group: "Lipid Profile" },
    { name: "LDL",                  value: 64,     unit: "mg/dL",     ref_low: 0,     ref_high: 99.9,  status: "NORMAL", group: "Lipid Profile" },
    { name: "Non-HDL",              value: 91,     unit: "mg/dL",     ref_low: 0,     ref_high: 130,   status: "NORMAL", group: "Lipid Profile" },
    // Liver
    { name: "Bilirubin",            value: 0.41,   unit: "mg/dL",     ref_low: 0.1,   ref_high: 1.2,   status: "NORMAL", group: "Liver Function" },
    { name: "Total Protein",        value: 6.90,   unit: "g/dL",      ref_low: 6.4,   ref_high: 8.3,   status: "NORMAL", group: "Liver Function" },
    { name: "Albumin",              value: 4.55,   unit: "g/dL",      ref_low: 3.5,   ref_high: 5.0,   status: "NORMAL", group: "Liver Function" },
    { name: "SGOT",                 value: 34,     unit: "U/L",       ref_low: 0,     ref_high: 33.9,  status: "HIGH",   group: "Liver Function" },
    { name: "SGPT",                 value: 41,     unit: "U/L",       ref_low: 7,     ref_high: 49,    status: "NORMAL", group: "Liver Function" },
    { name: "ALP",                  value: 65,     unit: "U/L",       ref_low: 40,    ref_high: 129,   status: "NORMAL", group: "Liver Function" },
    { name: "GGT",                  value: 17,     unit: "U/L",       ref_low: 10,    ref_high: 71,    status: "NORMAL", group: "Liver Function" },
    // Bone
    { name: "Calcium",              value: 9.4,    unit: "mg/dL",     ref_low: 8.7,   ref_high: 10.4,  status: "NORMAL", group: "Bone Metabolism" },
    // Vitamins & Hormones
    { name: "Vitamin D",            value: 20.4,   unit: "ng/mL",     ref_low: 30,    ref_high: 100,   status: "LOW",    group: "Vitamins & Hormones" },
    { name: "Vitamin B12",          value: 160.0,  unit: "pg/mL",     ref_low: 211,   ref_high: 911,   status: "LOW",    group: "Vitamins & Hormones" },
    // Thyroid
    { name: "T3",                   value: 1.20,   unit: "ng/mL",     ref_low: 0.60,  ref_high: 1.81,  status: "NORMAL", group: "Thyroid Profile" },
    { name: "T4",                   value: 7.8,    unit: "µg/dL",     ref_low: 4.5,   ref_high: 12.6,  status: "NORMAL", group: "Thyroid Profile" },
    { name: "TSH",                  value: 7.158,  unit: "uIU/mL",    ref_low: 0.55,  ref_high: 4.78,  status: "HIGH",   group: "Thyroid Profile" },
    // Reproductive
    { name: "Testosterone",         value: 775.26, unit: "ng/dL",     ref_low: 264,   ref_high: 916,   status: "NORMAL", group: "Reproductive" },
  ],

  abnormal: [
    { name: "RDW-CV",      value: 15.2,  unit: "%",       ref_low: 11.5, ref_high: 14.0, status: "HIGH", group: "CBC" },
    { name: "Neutrophils", value: 38.3,  unit: "%",       ref_low: 40,   ref_high: 80,   status: "LOW",  group: "CBC" },
    { name: "Lymphocytes", value: 53.0,  unit: "%",       ref_low: 20,   ref_high: 40,   status: "HIGH", group: "CBC" },
    { name: "ALC",         value: 3.34,  unit: "10³/μL",  ref_low: 1.0,  ref_high: 3.0,  status: "HIGH", group: "CBC" },
    { name: "ABC",         value: 0.01,  unit: "10³/μL",  ref_low: 0.02, ref_high: 0.1,  status: "LOW",  group: "CBC" },
    { name: "MPV",         value: 12.3,  unit: "fL",      ref_low: 6.5,  ref_high: 12.0, status: "HIGH", group: "CBC" },
    { name: "PDW",         value: 25.1,  unit: "%",       ref_low: 9,    ref_high: 17,   status: "HIGH", group: "CBC" },
    { name: "HDL",         value: 38,    unit: "mg/dL",   ref_low: 39.5, ref_high: 999,  status: "LOW",  group: "Lipid Profile" },
    { name: "SGOT",        value: 34,    unit: "U/L",     ref_low: 0,    ref_high: 33.9, status: "HIGH", group: "Liver Function" },
    { name: "Vitamin D",   value: 20.4,  unit: "ng/mL",   ref_low: 30,   ref_high: 100,  status: "LOW",  group: "Vitamins & Hormones" },
    { name: "Vitamin B12", value: 160.0, unit: "pg/mL",   ref_low: 211,  ref_high: 911,  status: "LOW",  group: "Vitamins & Hormones" },
    { name: "TSH",         value: 7.158, unit: "uIU/mL",  ref_low: 0.55, ref_high: 4.78, status: "HIGH", group: "Thyroid Profile" },
  ],

  alerts: [
    { severity: "critical", title: "Subclinical Hypothyroidism", system: "Thyroid", marker: "TSH", value: 7.158, unit: "uIU/mL",
      detail: "TSH 7.158 uIU/mL — 50% above ULN (ref 0.55–4.78). T3 & T4 remain normal (subclinical). This is a 3-year progressive rise: 3.06 (2022) → 2.77 (2024) → 7.16 (2026). Endocrinology referral warranted — evaluate for Hashimoto's thyroiditis (Anti-TPO antibody + thyroid ultrasound). Untreated subclinical hypothyroidism impairs cognition, elevates LDL, and increases cardiovascular risk." },
    { severity: "high", title: "Vitamin D Re-Deficiency", system: "Vitamins", marker: "Vitamin D", value: 20.4, unit: "ng/mL",
      detail: "Vitamin D 20.4 ng/mL — insufficient (ref 30–100 ng/mL). Levels recovered to 31.7 in Sep 2024 after supplementation, then fell again — classic stop-supplement relapse. Resume cholecalciferol 60,000 IU weekly × 8 weeks, then 2000 IU/day maintenance. Insufficiency at 25 affects bone density, immune function, and mood." },
    { severity: "high", title: "Vitamin B12 Below Reference", system: "Vitamins", marker: "Vitamin B12", value: 160.0, unit: "pg/mL",
      detail: "B12 160 pg/mL — below normal (ref 211–911 pg/mL). Previously corrected to 218 pg/mL in 2024 after supplementation, now declining again — consistent with dietary inadequacy or poor absorption. Methylcobalamin 1500 µg IM weekly × 4 weeks is more effective than oral supplementation at this level." },
    { severity: "warning", title: "Relative Lymphocytosis", system: "Haematology", marker: "Lymphocytes", value: 53.0, unit: "%",
      detail: "Lymphocytes 53% (ref 20–40%) with ALC 3.34 × 10³/µL. Low neutrophil-to-lymphocyte ratio is typically post-viral or physiological stress response. Correlate with recent illness history; repeat CBC in 4–6 weeks to confirm resolution. Rule out EBV/CMV if persistent." },
    { severity: "warning", title: "Low HDL Cholesterol", system: "Lipids", marker: "HDL", value: 38, unit: "mg/dL",
      detail: "HDL 38 mg/dL — below desirable (ref ≥ 39.5 mg/dL). Low HDL is an independent cardiovascular risk factor even at 25. First-line: aerobic exercise 150+ min/week, reduce refined carbohydrates and trans fats, increase omega-3 intake. Recheck lipid panel in 6 months." },
  ],

  risk_scores: [
    { category: "Thyroid Dysfunction",    score: 0.89, label: "High Risk",     shap: [{ feature: "TSH",         impact: 0.89, positive: true }] },
    { category: "Vitamin Deficiency",     score: 0.73, label: "High Risk",     shap: [{ feature: "Vitamin D",   impact: 0.42, positive: true }, { feature: "Vitamin B12", impact: 0.31, positive: true }] },
    { category: "Immune Dysregulation",   score: 0.44, label: "Moderate Risk", shap: [{ feature: "Lymphocytes", impact: 0.28, positive: true }, { feature: "ALC",         impact: 0.16, positive: true }] },
    { category: "Metabolic / Lipid Risk", score: 0.29, label: "Low Risk",      shap: [{ feature: "HDL",         impact: 0.29, positive: true }] },
    { category: "Liver Stress",           score: 0.18, label: "Low Risk",      shap: [{ feature: "SGOT",        impact: 0.18, positive: true }] },
  ],

  system_health: [
    { name: "Thyroid",      score: 32, flags: 1, color: "#FF4060" },
    { name: "Vitamins",     score: 48, flags: 2, color: "#FFB020" },
    { name: "Haematology",  score: 62, flags: 5, color: "#FFB020" },
    { name: "Lipids",       score: 70, flags: 1, color: "#4D9EFF" },
    { name: "Liver",        score: 85, flags: 1, color: "#00D4AA" },
    { name: "Kidney",       score: 92, flags: 0, color: "#00D4AA" },
    { name: "Diabetes",     score: 94, flags: 0, color: "#00D4AA" },
    { name: "Inflammatory", score: 97, flags: 0, color: "#00D4AA" },
  ],

  advisory: {
    summary: "Demo Patient (23M) shows a progressive thyroid concern: TSH has risen from 3.06 (Jun 2022) → 2.77 (Sep 2024) → 7.16 (May 2026), now in subclinical hypothyroid range. Both Vitamin D and B12 deficiencies have relapsed after prior correction — consistent with non-adherence to maintenance supplementation. CBC differential shows relative lymphocytosis (likely viral/stress response). All metabolic, renal, and inflammatory markers are reassuringly normal.",
    sections: [
      { icon: "🔴", tag: "Priority 1 · Thyroid", key: "Subclinical Hypothyroidism", values: "TSH 7.158 uIU/mL — T3 & T4 normal", color: "#FF4060",
        recs: [
          "Endocrinology referral — evaluate for Hashimoto's thyroiditis (Anti-TPO antibody + thyroid ultrasound)",
          "Repeat full TFT (Free T3, Free T4, TSH) in 6–8 weeks to confirm trend",
          "Discuss levothyroxine initiation if TSH exceeds 10 or fatigue/weight gain symptoms emerge",
        ] },
      { icon: "🟠", tag: "Priority 2 · Vitamins", key: "Vitamin D & B12 Relapse", values: "Vit D 20.4 ng/mL ↓  ·  B12 160 pg/mL ↓", color: "#FFB020",
        recs: [
          "Restart cholecalciferol 60,000 IU weekly × 8 weeks, then 2000 IU/day maintenance — do not discontinue",
          "Methylcobalamin B12 1500 µg IM weekly × 4 weeks; or 1000 µg sublingual daily if avoiding injections",
          "Recheck Vitamin D and B12 at 3 months to confirm correction",
        ] },
      { icon: "🟡", tag: "Priority 3 · Haematology", key: "Relative Lymphocytosis", values: "Lymphocytes 53% ↑  ·  ALC 3.34 × 10³/µL ↑", color: "#F59E0B",
        recs: [
          "Likely post-viral or stress response — correlate with recent illness history",
          "Repeat CBC in 4–6 weeks; if lymphocytosis persists, rule out EBV, CMV, and lymphoproliferative disorders",
          "No immediate intervention needed; monitor",
        ] },
      { icon: "🔵", tag: "Priority 4 · Lipids", key: "Low HDL Cholesterol", values: "HDL 38 mg/dL (ref ≥ 39.5)", color: "#4D9EFF",
        recs: [
          "Aerobic exercise 150+ min/week — most effective lifestyle intervention for raising HDL",
          "Reduce refined carbohydrates and trans fats; increase omega-3 rich foods (fatty fish, flaxseed, walnuts)",
          "Recheck lipid panel in 6 months after lifestyle changes; LDL and triglycerides are currently healthy",
        ] },
    ],
  },
};

// ── Longitudinal trends across all 3 reports ─────────────────────────────────
// Shape mirrors get_patient_trends() API response so TrendsTab renders identically.
// Trajectories pre-computed using the same linear-regression logic as store.py.

const _tshTraj = {
  direction:        "RISING",
  assessment:       "WORSENING",
  pct_change:       133.9,
  slope_per_month:  0.08169,
  days_to_breach:   null,
  months_to_breach: null,
  alert_severity:   "critical",
  alert_message:    "Has risen 134% over 47.1 months (3.1 → 7.2 uIU/mL). Currently HIGH and trending further from normal.",
};

export const DEMO_TRENDS = {
  patient:      { id: "demo-patient-1", full_name: "Demo Patient", sex: "Male" },
  report_count: 3,
  reports: [
    { id: "demo-rpt-1", report_date: "2022-06-15", lab_name: "Apollo Diagnostics" },
    { id: "demo-rpt-2", report_date: "2024-09-10", lab_name: "TATA 1mg Labs"      },
    { id: "demo-rpt-3", report_date: "2026-05-20", lab_name: "TATA 1mg Labs"      },
  ],

  trends: {
    // ── 3-report biomarkers ────────────────────────────────────────────────────
    "TSH": {
      points: [
        { date: "2022-06-15", value: 3.060, status: "NORMAL", unit: "uIU/mL", ref_low: 0.55, ref_high: 4.78 },
        { date: "2024-09-10", value: 2.774, status: "NORMAL", unit: "uIU/mL", ref_low: 0.55, ref_high: 4.78 },
        { date: "2026-05-20", value: 7.158, status: "HIGH",   unit: "uIU/mL", ref_low: 0.55, ref_high: 4.78 },
      ],
      trajectory: _tshTraj,
    },

    "Vitamin D": {
      points: [
        { date: "2022-06-15", value: 14.02, status: "LOW",    unit: "ng/mL", ref_low: 30, ref_high: 100 },
        { date: "2024-09-10", value: 31.7,  status: "NORMAL", unit: "ng/mL", ref_low: 30, ref_high: 100 },
        { date: "2026-05-20", value: 20.4,  status: "LOW",    unit: "ng/mL", ref_low: 30, ref_high: 100 },
      ],
      trajectory: {
        direction:        "RISING",
        assessment:       "NORMALIZING",
        pct_change:       45.5,
        slope_per_month:  0.16535,
        days_to_breach:   null,
        months_to_breach: null,
        alert_severity:   null,
        alert_message:    "Improving — risen 46% over 47.1 months (14 → 20 ng/mL). Trending toward normal range.",
      },
    },

    "Vitamin B12": {
      points: [
        { date: "2022-06-15", value: 78.0,  status: "LOW",    unit: "pg/mL", ref_low: 211, ref_high: 911 },
        { date: "2024-09-10", value: 218.0, status: "NORMAL", unit: "pg/mL", ref_low: 211, ref_high: 911 },
        { date: "2026-05-20", value: 160.0, status: "LOW",    unit: "pg/mL", ref_low: 211, ref_high: 911 },
      ],
      trajectory: {
        direction:        "RISING",
        assessment:       "NORMALIZING",
        pct_change:       105.1,
        slope_per_month:  1.94034,
        days_to_breach:   null,
        months_to_breach: null,
        alert_severity:   null,
        alert_message:    "Improving — risen 105% over 47.1 months (78 → 160 pg/mL). Trending toward normal range.",
      },
    },

    "T4": {
      points: [
        { date: "2022-06-15", value: 6.41, status: "NORMAL", unit: "µg/dL", ref_low: 4.5, ref_high: 12.6 },
        { date: "2024-09-10", value: 9.2,  status: "NORMAL", unit: "µg/dL", ref_low: 4.5, ref_high: 12.6 },
        { date: "2026-05-20", value: 7.8,  status: "NORMAL", unit: "µg/dL", ref_low: 4.5, ref_high: 12.6 },
      ],
      trajectory: {
        direction:        "RISING",
        assessment:       "STABLE",
        pct_change:       21.7,
        slope_per_month:  0.03378,
        days_to_breach:   null,
        months_to_breach: null,
        alert_severity:   null,
        alert_message:    "Stable over 47.1 months (+21.7% change, 6.4 → 7.8 µg/dL).",
      },
    },

    // ── 2-report biomarkers ────────────────────────────────────────────────────
    "Hemoglobin": {
      points: [
        { date: "2022-06-15", value: 15.9, status: "NORMAL", unit: "g/dL", ref_low: 13.0, ref_high: 17.0 },
        { date: "2026-05-20", value: 15.2, status: "NORMAL", unit: "g/dL", ref_low: 13.0, ref_high: 17.0 },
      ],
      trajectory: {
        direction:        "STABLE",
        assessment:       "STABLE",
        pct_change:       -4.4,
        slope_per_month:  -0.01491,
        days_to_breach:   null,
        months_to_breach: null,
        alert_severity:   null,
        alert_message:    "Stable over 47.1 months (-4.4% change, 15.9 → 15.2 g/dL).",
      },
    },

    "Iron Serum": {
      points: [
        { date: "2022-06-15", value: 79,  status: "NORMAL", unit: "μg/dL", ref_low: 49, ref_high: 181 },
        { date: "2026-05-20", value: 114, status: "NORMAL", unit: "μg/dL", ref_low: 49, ref_high: 181 },
      ],
      trajectory: {
        direction:        "RISING",
        assessment:       "STABLE",
        pct_change:       44.3,
        slope_per_month:  0.74521,
        days_to_breach:   null,
        months_to_breach: null,
        alert_severity:   null,
        alert_message:    "Stable over 47.1 months (+44.3% change, 79 → 114 μg/dL).",
      },
    },

    "Calcium": {
      points: [
        { date: "2022-06-15", value: 10.20, status: "HIGH",   unit: "mg/dL", ref_low: 8.4, ref_high: 10.2 },
        { date: "2026-05-20", value: 9.4,   status: "NORMAL", unit: "mg/dL", ref_low: 8.7, ref_high: 10.4 },
      ],
      trajectory: {
        direction:        "FALLING",
        assessment:       "STABLE",
        pct_change:       -7.8,
        slope_per_month:  -0.01702,
        days_to_breach:   null,
        months_to_breach: null,
        alert_severity:   null,
        alert_message:    "Stable over 47.1 months (-7.8% change, 10.2 → 9.4 mg/dL).",
      },
    },

    // ── Single readings (May 2026 only) ───────────────────────────────────────
    "ESR":     { points: [{ date: "2026-05-20", value: 5,     status: "NORMAL", unit: "mm/hr", ref_low: 0,    ref_high: 15    }], trajectory: null },
    "HbA1c":   { points: [{ date: "2026-05-20", value: 5.3,   status: "NORMAL", unit: "%",     ref_low: 4.0,  ref_high: 5.6   }], trajectory: null },
    "HDL":     { points: [{ date: "2026-05-20", value: 38,    status: "LOW",    unit: "mg/dL", ref_low: 39.5, ref_high: 999   }], trajectory: null },
    "Ferritin":{ points: [{ date: "2026-05-20", value: 109.9, status: "NORMAL", unit: "ng/mL", ref_low: 12,   ref_high: 300   }], trajectory: null },
    "SGOT":    { points: [{ date: "2026-05-20", value: 34,    status: "HIGH",   unit: "U/L",   ref_low: 0,    ref_high: 33.9  }], trajectory: null },
    "T3":      { points: [{ date: "2026-05-20", value: 1.20,  status: "NORMAL", unit: "ng/mL", ref_low: 0.60, ref_high: 1.81  }], trajectory: null },
  },

  trajectory_alerts: [
    {
      name:          "TSH",
      current_value: 7.158,
      unit:          "uIU/mL",
      trajectory:    _tshTraj,
    },
  ],
};
