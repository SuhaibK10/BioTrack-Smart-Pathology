// ── Landing page design tokens (dark navy) ───────────────────
export const L = {
  bg:     '#0B1426',
  card:   '#111D33',
  border: 'rgba(255,255,255,0.07)',
  border2:'rgba(255,255,255,0.14)',
  blue:   '#3B82F6',
  blueD:  'rgba(59,130,246,0.12)',
  blueB:  'rgba(59,130,246,0.25)',
  t1:     '#F1F5F9',
  t2:     '#94A3B8',
  t3:     '#475569',
};

// ── Clinical dashboard design tokens (dark) ──────────────────
export const C = {
  bg:      '#080F1C',
  surface: '#0D1829',
  sidebar: '#060C18',
  sidebarH:'#0F1C30',
  sidebarT:'#4E6E8E',
  sidebarTA:'#E2E8F0',
  border:  'rgba(255,255,255,0.07)',
  border2: 'rgba(255,255,255,0.13)',
  blue:    '#60A5FA',
  blueL:   'rgba(96,165,250,0.1)',
  blueB:   'rgba(96,165,250,0.22)',
  t1:      '#F1F5F9',
  t2:      '#8AA4BE',
  t3:      '#4E6E8E',
  // severity — lightened for dark backgrounds
  red:  '#F87171', redL: 'rgba(248,113,113,0.1)',  redB: 'rgba(248,113,113,0.3)',
  amb:  '#FBBF24', ambL: 'rgba(251,191,36,0.08)',   ambB: 'rgba(251,191,36,0.25)',
  grn:  '#34D399', grnL: 'rgba(52,211,153,0.08)',   grnB: 'rgba(52,211,153,0.25)',
};

// ── Biomarker status helpers ──────────────────────────────────
export const sc  = s => s === 'HIGH' ? C.red  : s === 'LOW' ? C.amb  : C.grn;
export const scL = s => s === 'HIGH' ? C.redL : s === 'LOW' ? C.ambL : C.grnL;
export const scB = s => s === 'HIGH' ? C.redB : s === 'LOW' ? C.ambB : C.grnB;

// ── Alert severity helpers ────────────────────────────────────
export const pc  = sev => sev === 'critical' ? C.red  : sev === 'high' ? C.amb  : C.blue;
export const pcL = sev => sev === 'critical' ? C.redL : sev === 'high' ? C.ambL : C.blueL;
export const pcB = sev => sev === 'critical' ? C.redB : sev === 'high' ? C.ambB : C.blueB;
