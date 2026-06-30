import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { L, C } from '../../lib/tokens.js';
import { useCount } from '../../hooks/useCount.js';
import { analyzeReport } from '../../api.js';
import { DEMO_ANALYSIS } from '../../demoData.js';
import HeroPreview from './HeroPreview.jsx';

const STREAM = [
  { t: 'Hemoglobin',   v: '11.9 g/dL',   s: 'LOW'  },
  { t: 'TSH',          v: '7.964 uIU/mL', s: 'HIGH' },
  { t: 'ESR',          v: '77 mm/hr',     s: 'HIGH' },
  { t: 'CRP',          v: '8.10 mg/L',    s: 'HIGH' },
  { t: 'Iron Serum',   v: '54 μg/dL',     s: 'LOW'  },
  { t: 'Vitamin D',    v: '12.4 ng/mL',   s: 'LOW'  },
  { t: 'UACR',         v: '69.02 mg/g',   s: 'HIGH' },
  { t: 'Folate B9',    v: '3.57 ng/mL',   s: 'LOW'  },
  { t: 'Uric Acid',    v: '7.7 mg/dL',    s: 'HIGH' },
  { t: 'ALP',          v: '123 U/L',       s: 'HIGH' },
  { t: 'Microalbumin', v: '62.00 mg/L',   s: 'HIGH' },
  { t: 'BUN',          v: '28 mg/dL',      s: 'HIGH' },
];

const ipt = {
  padding: '9px 14px', borderRadius: 8, border: `1px solid ${L.border2}`,
  background: 'rgba(255,255,255,0.05)', color: L.t1, fontSize: 13, outline: 'none', width: '100%',
};

export default function LandingPage({ onResult, onSourceUrl }) {
  const [patientName, setPatientName] = useState('');
  const [patientAge,  setPatientAge]  = useState('');
  const [patientSex,  setPatientSex]  = useState('Male');
  const [status,      setStatus]      = useState('idle');
  const [progress,    setProgress]    = useState(0);
  const [scanPct,     setScanPct]     = useState(0);
  const [parsePct,    setParsePct]    = useState(0);
  const [rows,        setRows]        = useState([]);
  const [error,       setError]       = useState('');
  const [filePreviewUrl, setFilePreviewUrl] = useState(null);
  const [isImageFile, setIsImageFile] = useState(false);
  const [dragging,    setDragging]    = useState(false);
  const [ready,       setReady]       = useState(false);
  const [queue,       setQueue]       = useState([]);   // multi-file queue
  const fileRef = useRef();

  useEffect(() => { setTimeout(() => setReady(true), 120); }, []);

  const n1 = useCount(200, 1400, ready);
  const n2 = useCount(8,   700,  ready);
  const n3 = useCount(5,   900,  ready);

  function runDemoScan() {
    setStatus('demo-scanning'); setScanPct(0); setRows([]); setParsePct(0);
    let p = 0;
    const t1 = setInterval(() => {
      p += 1.8; setScanPct(Math.min(p, 100));
      if (p >= 100) {
        clearInterval(t1); setStatus('demo-parsing');
        let i = 0;
        const t2 = setInterval(() => {
          setRows(r => [...r, STREAM[i]]);
          setParsePct(Math.round(((i + 1) / STREAM.length) * 100));
          i++;
          if (i >= STREAM.length) { clearInterval(t2); setTimeout(() => onResult(DEMO_ANALYSIS, null), 500); }
        }, 160);
      }
    }, 16);
  }

  function prepareFile(file) {
    const url = URL.createObjectURL(file);
    setFilePreviewUrl(url);
    setIsImageFile(file.type.startsWith('image/'));
    onSourceUrl(url);
  }

  async function handleFile(file) {
    setError(''); setStatus('uploading'); setProgress(0);
    const fake = setInterval(() => setProgress(p => Math.min(p + 3, 85)), 120);
    try {
      const result = await analyzeReport({ file, name: patientName, age: parseInt(patientAge) || 0, sex: patientSex });
      clearInterval(fake); setProgress(100); setTimeout(() => onResult(result, patientName), 300);
    } catch (e) {
      clearInterval(fake);
      if (e.message.includes('Failed to fetch') || e.message.includes('NetworkError')) {
        setError('Backend offline — loading demo report.');
        setTimeout(() => runDemoScan(), 1200);
      } else {
        setStatus('idle'); setError(e.message);
      }
    }
  }

  async function processQueue(files) {
    const items = files.map(f => ({ name: f.name, file: f, status: 'pending', progress: 0, error: '' }));
    setQueue(items);
    setStatus('queue');
    let lastResult = null;
    for (let i = 0; i < items.length; i++) {
      setQueue(q => q.map((item, idx) => idx === i ? { ...item, status: 'processing' } : item));
      const fake = setInterval(() => setQueue(q => q.map((item, idx) =>
        idx === i ? { ...item, progress: Math.min(item.progress + 2, 88) } : item
      )), 120);
      try {
        const result = await analyzeReport({ file: items[i].file, name: patientName, age: parseInt(patientAge) || 0, sex: patientSex });
        clearInterval(fake);
        setQueue(q => q.map((item, idx) => idx === i ? { ...item, status: 'done', progress: 100 } : item));
        lastResult = result;
      } catch (e) {
        clearInterval(fake);
        setQueue(q => q.map((item, idx) => idx === i ? { ...item, status: 'error', progress: 0, error: e.message } : item));
      }
    }
    if (lastResult) {
      setTimeout(() => { setQueue([]); onResult(lastResult, patientName, 'trends'); }, 600);
    }
  }

  function handleFiles(files) {
    if (files.length === 1) {
      prepareFile(files[0]);
      handleFile(files[0]);
    } else if (files.length > 1) {
      processQueue(files);
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: `radial-gradient(ellipse 90% 55% at 50% -8%, rgba(45,212,191,0.07) 0%, ${L.bg} 58%)`, display: 'flex', flexDirection: 'column', color: L.t1 }}>
      {/* Nav */}
      <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 48px', height: 60, borderBottom: `1px solid ${L.border}`, position: 'sticky', top: 0, background: 'rgba(6,12,24,0.92)', backdropFilter: 'blur(16px)', zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <svg width="28" height="28" viewBox="0 0 26 26" fill="none">
            <rect width="26" height="26" rx="7" fill={L.blue} />
            <path d="M7 13h3l2-5 3 10 2-5h2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontWeight: 900, fontSize: 15, letterSpacing: -0.5, color: L.t1 }}>BioTrack</span>
          <span style={{ fontWeight: 400, fontSize: 15, color: L.blue }}>AI</span>
          <div style={{ width: 1, height: 16, background: L.border, margin: '0 8px' }} />
          <span style={{ fontSize: 11, color: L.t3, textTransform: 'uppercase', letterSpacing: 1.5 }}>Clinical Pathology Intelligence</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <div onClick={runDemoScan} style={{ padding: '7px 20px', borderRadius: 8, border: `1px solid ${L.border2}`, fontSize: 13, color: L.t1, cursor: 'pointer', background: 'transparent' }}>View Demo →</div>
        </div>
      </nav>

      {/* Hero grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', flex: 1, minHeight: 'calc(100vh - 60px)' }}>

        {/* Left — upload */}
        <motion.div
          style={{ padding: '72px 64px', display: 'flex', flexDirection: 'column', justifyContent: 'center', borderRight: `1px solid ${L.border}` }}
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px', borderRadius: 6, border: `1px solid ${L.border2}`, fontSize: 11, color: L.t2, letterSpacing: 0.4, marginBottom: 28, width: 'fit-content' }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: L.blue, display: 'inline-block' }} />
            OCR · XGBoost + SHAP · Gemini LLM · FastAPI
          </motion.div>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } } }}
            style={{ fontSize: 44, fontWeight: 900, letterSpacing: -2, lineHeight: 1.1, marginBottom: 20, color: L.t1 }}
          >
            Turn lab reports into<br />
            <span style={{ background: 'linear-gradient(120deg, #2DD4BF 0%, #67E8F9 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>clinical intelligence.</span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}
            style={{ fontSize: 15, color: L.t2, lineHeight: 1.8, marginBottom: 44, maxWidth: 460 }}
          >
            Upload any Indian pathology report — TATA 1mg, SRL, Metropolis, JNMC. Get structured biomarker extraction, XGBoost risk scores with SHAP explanations, and a Gemini-powered physician advisory. Upload multiple reports to track biomarker trends over time with longitudinal graphs and trajectory alerts.
          </motion.p>

          {/* Hero stats */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } } }}
            style={{ display: 'flex', gap: 32, marginBottom: 32 }}
          >
            {[
              { val: `${n1}+`, label: 'Biomarkers mapped' },
              { val: n2,       label: 'Organ systems scored' },
              { val: n3,       label: 'Pipeline stages' },
            ].map(({ val, label }) => (
              <div key={label}>
                <div style={{ fontSize: 26, fontWeight: 900, color: L.t1, letterSpacing: -1, lineHeight: 1 }}>{val}</div>
                <div style={{ fontSize: 11, color: L.t3, marginTop: 3 }}>{label}</div>
              </div>
            ))}
          </motion.div>

          {/* Upload card */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } }}
            style={{ background: L.card, border: `1px solid ${L.border2}`, borderRadius: 14, padding: 24 }}
          >
            {/* Patient inputs */}
            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <input placeholder="Patient name" value={patientName} onChange={e => setPatientName(e.target.value)} style={{ ...ipt, flex: 2 }} />
              <input placeholder="Age" type="number" value={patientAge} onChange={e => setPatientAge(e.target.value)} style={{ ...ipt, width: 72, flex: 'none' }} />
              <select value={patientSex} onChange={e => setPatientSex(e.target.value)} style={{ ...ipt, flex: 'none', width: 90 }}>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>

            {/* Dropzone */}
            <div
              onDragEnter={e => { e.preventDefault(); setDragging(true); }}
              onDragOver={e => e.preventDefault()}
              onDragLeave={() => setDragging(false)}
              onDrop={e => { e.preventDefault(); setDragging(false); const files = Array.from(e.dataTransfer.files || []); if (files.length) handleFiles(files); }}
              onClick={() => fileRef.current?.click()}
              style={{
                border: `1.5px dashed ${dragging ? L.blue : L.border2}`, borderRadius: 10,
                background: dragging ? L.blueD : 'rgba(255,255,255,0.02)',
                padding: '28px 20px', textAlign: 'center', cursor: 'pointer',
                transition: 'all .2s', marginBottom: 14,
              }}
            >
              <svg width="28" height="28" fill="none" viewBox="0 0 24 24" style={{ margin: '0 auto 10px' }}>
                <path d="M12 16V8M9 11l3-3 3 3M5 20h14" stroke={dragging ? L.blue : L.t3} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div style={{ fontSize: 13, fontWeight: 600, color: dragging ? L.blue : L.t2, marginBottom: 4 }}>Drop PDF or image here</div>
              <div style={{ fontSize: 11, color: L.t3 }}>Select multiple PDFs to track trends · TATA 1mg · SRL · Metropolis · JNMC</div>
            </div>
            <input ref={fileRef} type="file" accept=".pdf,.jpg,.jpeg,.png" multiple style={{ display: 'none' }}
              onChange={e => { const files = Array.from(e.target.files || []); if (files.length) handleFiles(files); }} />

            {/* Upload progress */}
            {status === 'uploading' && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: L.t2, marginBottom: 5 }}>
                  <span>Uploading to OCR pipeline…</span><span>{progress}%</span>
                </div>
                <div style={{ height: 3, background: L.border, borderRadius: 99 }}>
                  <div style={{ height: '100%', background: L.blue, borderRadius: 99, width: `${progress}%`, transition: 'width .1s' }} />
                </div>
              </div>
            )}

            {/* Demo scan progress */}
            {(status === 'demo-scanning' || status === 'demo-parsing') && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: L.t2, marginBottom: 5 }}>
                  <span style={{ color: L.blue, fontWeight: 600 }}>{status === 'demo-scanning' ? 'OCR scanning…' : 'Extracting biomarkers…'}</span>
                  <span style={{ fontFamily: 'monospace' }}>{status === 'demo-scanning' ? Math.round(scanPct) : parsePct}%</span>
                </div>
                <div style={{ height: 3, background: L.border, borderRadius: 99, marginBottom: 10 }}>
                  <div style={{ height: '100%', background: L.blue, borderRadius: 99, width: `${status === 'demo-scanning' ? scanPct : parsePct}%`, transition: 'width .1s' }} />
                </div>
                <AnimatePresence>
                  {rows.slice(-4).filter(Boolean).map((r, i) => (
                    <motion.div
                      key={`${r.t}-${i}`}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.22, ease: 'easeOut' }}
                      style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 8px', borderRadius: 5, marginBottom: 2, background: r.s === 'HIGH' ? C.redL : r.s === 'LOW' ? C.ambL : 'rgba(255,255,255,0.03)', borderLeft: `2px solid ${r.s === 'HIGH' ? C.red : r.s === 'LOW' ? C.amb : L.border2}` }}
                    >
                      <span style={{ fontSize: 10, color: r.s === 'HIGH' ? C.red : r.s === 'LOW' ? C.amb : L.t2 }}>{r.t}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, color: r.s === 'HIGH' ? C.red : r.s === 'LOW' ? C.amb : C.grn, fontFamily: 'monospace' }}>{r.v}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}

            {/* Multi-file queue */}
            {queue.length > 0 && (
              <div style={{ marginBottom: 14, background: 'rgba(255,255,255,0.03)', border: `1px solid ${L.border}`, borderRadius: 10, overflow: 'hidden' }}>
                <div style={{ padding: '8px 12px', borderBottom: `1px solid ${L.border}`, fontSize: 10, fontWeight: 700, color: L.t3, letterSpacing: 1, textTransform: 'uppercase' }}>
                  Processing {queue.length} reports for {patientName || 'patient'}
                </div>
                {queue.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderBottom: i < queue.length - 1 ? `1px solid ${L.border}` : 'none' }}>
                    <div style={{ width: 16, height: 16, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {item.status === 'done'       && <span style={{ color: '#10B981', fontSize: 13 }}>✓</span>}
                      {item.status === 'error'      && <span style={{ color: '#DC2626', fontSize: 13 }}>✗</span>}
                      {item.status === 'pending'    && <span style={{ color: L.t3,      fontSize: 10 }}>·</span>}
                      {item.status === 'processing' && (
                        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" style={{ animation: 'spin 1s linear infinite' }}>
                          <circle cx="6.5" cy="6.5" r="5" stroke={L.border2} strokeWidth="1.5" />
                          <path d="M6.5 1.5a5 5 0 015 5" stroke={L.blue} strokeWidth="1.5" strokeLinecap="round" />
                          <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
                        </svg>
                      )}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 11, color: item.status === 'error' ? '#FCA5A5' : L.t2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</div>
                      {item.status === 'processing' && (
                        <div style={{ height: 2, background: L.border, borderRadius: 99, marginTop: 3 }}>
                          <div style={{ height: '100%', background: L.blue, borderRadius: 99, width: `${item.progress}%`, transition: 'width .1s' }} />
                        </div>
                      )}
                      {item.status === 'error' && <div style={{ fontSize: 10, color: '#FCA5A5', marginTop: 2 }}>{item.error}</div>}
                    </div>
                    <div style={{ fontSize: 10, color: item.status === 'done' ? '#10B981' : item.status === 'error' ? '#DC2626' : L.t3, flexShrink: 0 }}>
                      {item.status === 'done' ? '100%' : item.status === 'processing' ? `${item.progress}%` : item.status === 'error' ? 'failed' : 'waiting'}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Buttons */}
            <div style={{ display: 'flex', gap: 10 }}>
              <motion.div
                onClick={() => fileRef.current?.click()}
                whileHover={{ scale: 1.02, filter: 'brightness(1.1)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 11, borderRadius: 9, background: L.blue, fontSize: 13, fontWeight: 700, color: '#fff', cursor: 'pointer' }}
              >
                <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
                  <path d="M7 9V2M4 5l3-3 3 3M2 11.5h10" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
                Upload Report
              </motion.div>
              <motion.div
                onClick={runDemoScan}
                whileHover={{ scale: 1.02, borderColor: L.blue, color: L.t1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '11px 18px', borderRadius: 9, border: `1px solid ${L.border2}`, fontSize: 13, color: L.t2, cursor: 'pointer', flexShrink: 0 }}
              >
                ▶ Demo
              </motion.div>
            </div>
            {error && <div style={{ marginTop: 10, fontSize: 12, color: C.amb }}>{error}</div>}
          </motion.div>

          {/* Attribution */}
          <div style={{ marginTop: 32, paddingTop: 24, borderTop: `1px solid ${L.border}`, display: 'flex', gap: 24 }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: L.t3, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 3 }}>Faculty Supervisor</div>
              <div style={{ fontSize: 12, color: L.t2 }}>Prof. Nishat Afroz · Dean, Dept. of Pathology · JNMC · AMU</div>
            </div>
            <div style={{ width: 1, background: L.border }} />
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: L.t3, letterSpacing: 0.5, textTransform: 'uppercase', marginBottom: 3 }}>Stack</div>
              <div style={{ fontSize: 11, color: L.t3 }}>Tesseract · XGBoost · SHAP · Gemini · FastAPI · Supabase</div>
            </div>
          </div>
        </motion.div>

        {/* Right — preview or scan view */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          style={{ padding: '72px 64px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: L.card }}
        >
          {filePreviewUrl && status === 'uploading' ? (
            <div style={{ width: '100%', maxWidth: 500, background: '#0A111F', border: `1px solid ${L.border}`, borderRadius: 14, overflow: 'hidden', boxShadow: '0 24px 60px rgba(0,0,0,0.5)', height: 460, display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 14px', borderBottom: `1px solid ${L.border}`, background: 'rgba(255,255,255,0.02)', flexShrink: 0 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F57' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FEBC2E' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28C840' }} />
                <div style={{ flex: 1, height: 18, background: 'rgba(255,255,255,0.04)', borderRadius: 4, margin: '0 12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 9, color: L.t3 }}>OCR pipeline scanning · {progress}% complete</span>
                </div>
              </div>
              <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                {isImageFile
                  ? <img src={filePreviewUrl} style={{ width: '100%', height: '100%', objectFit: 'contain', opacity: 0.7 }} alt="report" />
                  : <iframe src={filePreviewUrl} style={{ width: '100%', height: '100%', border: 'none', opacity: 0.75 }} title="Report" />}
                <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2 }}>
                  <div style={{ position: 'absolute', left: 0, right: 0, top: `${progress}%`, height: 2, background: `linear-gradient(90deg,transparent,${L.blue},transparent)`, boxShadow: `0 0 12px ${L.blue}`, transition: 'top .1s linear' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,20,38,0.15)' }} />
                </div>
              </div>
            </div>
          ) : (
            <HeroPreview />
          )}
        </motion.div>
      </div>
    </div>
  );
}
