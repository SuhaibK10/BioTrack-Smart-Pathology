import { motion } from 'framer-motion';
import { C, sc, pc, pcL, pcB } from '../../lib/tokens.js';
import { getTrend } from '../../lib/trends.js';
import RefBar from '../ui/RefBar.jsx';
import SeverityPill from '../ui/SeverityPill.jsx';
import TrendChip from '../ui/TrendChip.jsx';

export default function OverviewTab({ keyBm, gaugeVals, abn, alerts, prevBm }) {
  return (
    <div style={{ padding: '24px 28px' }}>
      {/* Key biomarker cards */}
      <div style={{ fontSize: 11, fontWeight: 700, color: C.t3, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 14 }}>
        Key Biomarkers{prevBm ? ' · vs previous report' : ''}
      </div>
      <motion.div
        style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 28 }}
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {keyBm.map((m, i) => {
          const trend = getTrend(m.name, m.value, prevBm, m.status);
          return (
            <motion.div
              key={m.name || i}
              variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] } } }}
              whileHover={{ y: -3, transition: { duration: 0.18 } }}
              style={{ background: C.surface, borderRadius: 12, padding: '16px 18px', border: `1px solid ${C.border}`, borderTop: `3px solid ${sc(m.status || 'NORMAL')}`, cursor: 'default' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: C.t2 }}>{m.name}</span>
                <TrendChip trend={trend} />
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, marginBottom: 2 }}>
                <span style={{ fontSize: 30, fontWeight: 900, color: sc(m.status || 'NORMAL'), letterSpacing: -1, lineHeight: 1 }}>{gaugeVals[i]}</span>
                <span style={{ fontSize: 11, color: C.t3 }}>{m.unit || ''}</span>
              </div>
              <SeverityPill status={m.status || 'NORMAL'} />
              <RefBar value={m.value || 0} low={m.ref_low} high={m.ref_high} status={m.status || 'NORMAL'} />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 1 }}>
                <span style={{ fontSize: 9, color: C.t3 }}>ref {m.ref_low}</span>
                <span style={{ fontSize: 9, color: C.t3 }}>{m.ref_high}</span>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Two-column: abnormal list + clinical findings */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

        {/* Abnormal results */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.t3, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 14 }}>All Abnormal Results</div>
          <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, overflow: 'hidden' }}>
            {abn.map((m, i) => {
              const trend = getTrend(m.name, m.value, prevBm, m.status);
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderBottom: i < abn.length - 1 ? `1px solid ${C.border}` : 'none', background: i % 2 === 0 ? C.surface : 'rgba(255,255,255,0.025)' }}>
                  <div style={{ width: 3, height: 22, borderRadius: 99, background: sc(m.status || 'NORMAL'), flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: C.t1, flex: 1, fontWeight: 500 }}>{m.name || '—'}</span>
                  <span style={{ fontSize: 13, fontWeight: 800, color: sc(m.status || 'NORMAL'), fontFamily: 'monospace', minWidth: 44, textAlign: 'right' }}>{m.value}</span>
                  <span style={{ fontSize: 10, color: C.t3, width: 38 }}>{m.unit || ''}</span>
                  <TrendChip trend={trend} />
                  <SeverityPill status={m.status || 'NORMAL'} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Clinical findings */}
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.t3, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 14 }}>Clinical Findings — {alerts.length} Flagged</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {alerts.map((f, i) => {
              if (!f) return null;
              const sev = f.severity || 'moderate';
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}
                  style={{ background: pcL(sev), border: `1px solid ${pcB(sev)}`, borderLeft: `3px solid ${pc(sev)}`, borderRadius: 10, overflow: 'hidden' }}
                >
                  <div style={{ padding: '12px 14px 8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: C.t1 }}>{f.title || ''}</div>
                      <span style={{ fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 4, background: `${pc(sev)}18`, color: pc(sev), flexShrink: 0, marginLeft: 8 }}>{f.system || ''}</span>
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: pc(sev), fontFamily: 'monospace', marginBottom: 6 }}>{f.marker || ''}: {f.value} {f.unit || ''}</div>
                    <p style={{ fontSize: 11, color: C.t2, lineHeight: 1.7, margin: 0 }}>{f.detail || ''}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
