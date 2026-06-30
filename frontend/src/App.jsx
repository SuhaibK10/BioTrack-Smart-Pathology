import { useState } from 'react';
import { saveHistory, loadPrevious } from './lib/history.js';
import { DEMO_PREVIOUS, DEMO_TRENDS } from './demoData.js';
import LandingPage from './components/landing/LandingPage.jsx';
import Dashboard from './components/dashboard/Dashboard.jsx';

export default function App() {
  const [screen,     setScreen]     = useState('upload');
  const [data,       setData]       = useState(null);
  const [sourceUrl,  setSourceUrl]  = useState(null);
  const [prevBm,     setPrevBm]     = useState(null);
  const [defaultTab,  setDefaultTab]  = useState('overview');
  const [isDemoMode,  setIsDemoMode]  = useState(false);

  function handleResult(result, patientName, tab = 'overview') {
    if (patientName) {
      const prev = loadPrevious(patientName);
      setPrevBm(prev ? prev.biomarkers : null);
      saveHistory(patientName, result);
      setIsDemoMode(false);
    } else {
      setPrevBm(DEMO_PREVIOUS.biomarkers);
      setIsDemoMode(true);
    }
    setData(result);
    setDefaultTab(tab);
    setScreen('dashboard');
  }

  function handleBack() {
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    setSourceUrl(null);
    setData(null);
    setPrevBm(null);
    setIsDemoMode(false);
    setScreen('upload');
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,900&family=JetBrains+Mono:wght@400;500;700&display=swap');
        *,*::before,*::after { box-sizing: border-box; margin: 0; padding: 0 }
        body { background: #0B1426 }
        button, input, select { font-family: inherit }
        input::placeholder { color: #475569 }
        select option { background: #1E293B; color: #F1F5F9 }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px) } to { opacity: 1; transform: none } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(5px) } to { opacity: 1; transform: none } }
        ::-webkit-scrollbar { width: 4px; height: 4px }
        ::-webkit-scrollbar-track { background: transparent }
        ::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.12); border-radius: 99px }
      `}</style>
      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, letterSpacing: -0.1 }}>
        {screen === 'upload'
          ? <LandingPage onResult={handleResult} onSourceUrl={setSourceUrl} />
          : <Dashboard   data={data} prevBm={prevBm} onBack={handleBack} sourceUrl={sourceUrl} defaultTab={defaultTab} demoTrends={isDemoMode ? DEMO_TRENDS : null} />
        }
      </div>
    </>
  );
}
