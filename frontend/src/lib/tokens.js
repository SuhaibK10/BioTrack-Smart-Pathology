// ── Landing page design tokens ────────────────────────────────
export const L = {
  bg:     '#060C18',
  card:   '#0B1828',
  border: 'rgba(255,255,255,0.06)',
  border2:'rgba(255,255,255,0.12)',
  blue:   '#2DD4BF',         // teal-400 — distinctive, clinical
  blueD:  'rgba(45,212,191,0.08)',
  blueB:  'rgba(45,212,191,0.2)',
  t1:     '#F0FAFA',
  t2:     '#7CB8C8',
  t3:     '#3A6272',
};

// ── Clinical dashboard design tokens (light) ─────────────────
export const C = {
  bg:      '#F0F4F8',
  surface: '#FFFFFF',
  sidebar: '#0F172A',
  sidebarH:'#1E293B',
  sidebarT:'#64748B',
  sidebarTA:'#F1F5F9',
  border:  'rgba(0,0,0,0.07)',
  border2: 'rgba(0,0,0,0.13)',
  blue:    '#2563EB',
  blueL:   'rgba(37,99,235,0.08)',
  blueB:   'rgba(37,99,235,0.18)',
  t1:      '#0F172A',
  t2:      '#475569',
  t3:      '#94A3B8',
  red:  '#DC2626', redL: 'rgba(220,38,38,0.08)',  redB: 'rgba(220,38,38,0.2)',
  amb:  '#D97706', ambL: 'rgba(217,119,6,0.08)',   ambB: 'rgba(217,119,6,0.2)',
  grn:  '#059669', grnL: 'rgba(5,150,105,0.08)',   grnB: 'rgba(5,150,105,0.2)',
};

// ── Biomarker status helpers ──────────────────────────────────
export const sc  = s => s === 'HIGH' ? C.red  : s === 'LOW' ? C.amb  : C.grn;
export const scL = s => s === 'HIGH' ? C.redL : s === 'LOW' ? C.ambL : C.grnL;
export const scB = s => s === 'HIGH' ? C.redB : s === 'LOW' ? C.ambB : C.grnB;

// ── Alert severity helpers ────────────────────────────────────
export const pc  = sev => sev === 'critical' ? C.red  : sev === 'high' ? C.amb  : C.blue;
export const pcL = sev => sev === 'critical' ? C.redL : sev === 'high' ? C.ambL : C.blueL;
export const pcB = sev => sev === 'critical' ? C.redB : sev === 'high' ? C.ambB : C.blueB;
