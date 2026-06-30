import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { C, sc } from '../../lib/tokens.js';
import { exportPDF } from '../../lib/pdf.js';
import { useCount } from '../../hooks/useCount.js';
import Sidebar from './Sidebar.jsx';
import OverviewTab from './OverviewTab.jsx';
import FullReportTab from './FullReportTab.jsx';
import AdvisoryTab from './AdvisoryTab.jsx';
import SourceTab from './SourceTab.jsx';
import TrendsTab from './TrendsTab.jsx';

const KEY_MARKERS = ['Hemoglobin', 'TSH', 'ESR', 'Vitamin D'];

export default function Dashboard({ data, prevBm, onBack, sourceUrl, defaultTab = 'overview', demoTrends }) {
  const [tab,     setTab]     = useState(defaultTab);
  const [mounted, setMounted] = useState(false);

  const bm      = Array.isArray(data?.biomarkers)    ? data.biomarkers                              : [];
  const rawAbn  = Array.isArray(data?.abnormal)       ? data.abnormal                               : bm.filter(b => b && b.status !== 'NORMAL');
  const abn     = rawAbn.filter(Boolean);
  const alerts  = Array.isArray(data?.alerts)         ? data.alerts.filter(Boolean)                 : [];
  const sysh    = Array.isArray(data?.system_health)  ? data.system_health.filter(Boolean)          : [];
  const adv     = data?.advisory || { summary: '', sections: [] };
  const pat     = data?.patient  || {};
  const stats   = data?.stats    || { total: bm.length, abnormal: abn.length, critical_flags: 0, systems_reviewed: 8 };

  const keyBm = KEY_MARKERS.map(n => bm.find(b => b && b.name === n)).filter(Boolean);

  // All hooks must be called before any conditional return
  const hb  = useCount(keyBm[0]?.value || 0, 1100, mounted);
  const tsh = useCount(keyBm[1]?.value || 0, 1300, mounted);
  const esr = useCount(keyBm[2]?.value || 0, 900,  mounted);
  const vd  = useCount(keyBm[3]?.value || 0, 1200, mounted);
  const gaugeVals = [hb, tsh, esr, vd];

  useEffect(() => { setTimeout(() => setMounted(true), 80); }, []);

  if (!data || !data.biomarkers) return null;

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: C.bg, overflow: 'hidden', fontFamily: "'DM Sans',sans-serif" }}>
      {/* Top nav bar */}
      <div style={{ height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', background: C.surface, borderBottom: `1px solid ${C.border}`, flexShrink: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: C.t3 }}>BioTrack AI</div>
          <svg width="12" height="12" fill="none" viewBox="0 0 12 12">
            <path d="M4.5 1.5L7.5 6l-3 4.5" stroke={C.t3} strokeWidth="1.2" strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 13, fontWeight: 700, color: C.t1 }}>{pat.name || 'Patient'}</div>
          <span style={{ fontSize: 11, color: C.t3 }}>· {data.report_date || ''}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {prevBm && (
            <div style={{ fontSize: 11, color: C.blue, padding: '3px 10px', borderRadius: 99, background: C.blueL, border: `1px solid ${C.blueB}` }}>
              ↻ Trend vs previous report
            </div>
          )}
          <button onClick={() => exportPDF(data)} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 14px', borderRadius: 7, fontSize: 12, border: `1px solid ${C.border2}`, background: C.surface, color: C.blue, cursor: 'pointer', fontWeight: 600 }}>
            <svg width="12" height="12" fill="none" viewBox="0 0 12 12">
              <path d="M2 9v1.5h8V9M6 1v6M4 5l2 2 2-2" stroke={C.blue} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Export PDF
          </button>
          <div style={{ width: 1, height: 20, background: C.border }} />
          <button onClick={onBack} style={{ padding: '6px 14px', borderRadius: 7, fontSize: 12, border: `1px solid ${C.border}`, background: C.surface, color: C.t2, cursor: 'pointer' }}>+ New Report</button>
        </div>
      </div>

      {/* Body: sidebar + content */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <Sidebar data={data} tab={tab} onTabChange={setTab} sysh={sysh} stats={stats} sourceUrl={sourceUrl} />

        <div style={{ flex: 1, overflow: 'auto', background: C.bg, position: 'relative' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {tab === 'overview'  && <OverviewTab    keyBm={keyBm} gaugeVals={gaugeVals} abn={abn} alerts={alerts} prevBm={prevBm} />}
              {tab === 'report'    && <FullReportTab  bm={bm} reportDate={data.report_date} prevBm={prevBm} />}
              {tab === 'trends'    && <TrendsTab      patientName={pat.name} demoTrends={demoTrends} />}
              {tab === 'advisory'  && <AdvisoryTab    adv={adv} />}
              {tab === 'source'    && <SourceTab      sourceUrl={sourceUrl} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
