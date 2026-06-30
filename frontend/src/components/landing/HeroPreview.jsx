import { C, sc } from '../../lib/tokens.js';
import RefBar from '../ui/RefBar.jsx';
import SeverityPill from '../ui/SeverityPill.jsx';

const PREVIEW = [
  { name: 'TSH',         value: 7.158, unit: 'uIU/mL', lo: 0.55, hi: 4.78,  status: 'HIGH' },
  { name: 'Vitamin D',   value: 20.4,  unit: 'ng/mL',  lo: 30,   hi: 100,   status: 'LOW'  },
  { name: 'Vitamin B12', value: 160.0, unit: 'pg/mL',  lo: 211,  hi: 911,   status: 'LOW'  },
  { name: 'HDL',         value: 38,    unit: 'mg/dL',  lo: 39.5, hi: 999,   status: 'LOW'  },
];

const SYSTEMS = [
  { name: 'Thyroid',      score: 32, color: C.red },
  { name: 'Vitamins',     score: 48, color: C.amb },
  { name: 'Haematology',  score: 62, color: C.amb },
  { name: 'Lipids',       score: 70, color: C.blue },
  { name: 'Inflammatory', score: 97, color: C.grn },
];

export default function HeroPreview() {
  return (
    <div style={{ background: C.surface, borderRadius: 16, padding: 20, boxShadow: '0 32px 80px rgba(0,0,0,0.6)', border: `1px solid ${C.border2}`, maxWidth: 440, width: '100%' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, paddingBottom: 12, borderBottom: `1px solid ${C.border}` }}>
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, color: C.t1 }}>Patient Report · 23y M</div>
          <div style={{ fontSize: 10, color: C.t3, marginTop: 2 }}>May 2026 · TATA 1mg Labs, Okhla</div>
        </div>
        <div style={{ display: 'flex', gap: 5 }}>
          <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 99, background: C.ambL, color: C.amb }}>12 Abnormal</span>
          <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 99, background: C.redL, color: C.red }}>1 Critical</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
        {PREVIEW.map(m => (
          <div key={m.name} style={{ background: C.bg, borderRadius: 10, padding: '10px 12px', borderLeft: `3px solid ${sc(m.status)}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
              <span style={{ fontSize: 10, fontWeight: 600, color: C.t2 }}>{m.name}</span>
              <SeverityPill status={m.status} />
            </div>
            <div style={{ fontSize: 22, fontWeight: 900, color: sc(m.status), letterSpacing: -0.5, lineHeight: 1 }}>{m.value}</div>
            <div style={{ fontSize: 9, color: C.t3, marginBottom: 4 }}>{m.unit}</div>
            <RefBar value={m.value} low={m.lo} high={m.hi} status={m.status} />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 2 }}>
              <span style={{ fontSize: 8, color: C.t3 }}>{m.lo}</span>
              <span style={{ fontSize: 8, color: C.t3 }}>ref: {m.lo}–{m.hi}</span>
              <span style={{ fontSize: 8, color: C.t3 }}>{m.hi}</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: C.redL, border: `1px solid ${C.redB}`, borderLeft: `3px solid ${C.red}`, borderRadius: 8, padding: '9px 12px', marginBottom: 12 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.red, marginBottom: 2 }}>Subclinical Hypothyroidism · Priority 1</div>
        <div style={{ fontSize: 10, color: C.t2, lineHeight: 1.5 }}>TSH 50% above ULN · 3-year progressive rise · Endocrinology referral warranted</div>
      </div>

      <div>
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1.5, color: C.t3, textTransform: 'uppercase', marginBottom: 8 }}>System Health</div>
        {SYSTEMS.map(s => (
          <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span style={{ fontSize: 10, color: C.t2, width: 82, flexShrink: 0 }}>{s.name}</span>
            <div style={{ flex: 1, height: 4, background: C.border, borderRadius: 99 }}>
              <div style={{ width: `${s.score}%`, height: '100%', background: s.color, borderRadius: 99 }} />
            </div>
            <span style={{ fontSize: 10, fontWeight: 700, color: s.color, width: 22, textAlign: 'right' }}>{s.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
