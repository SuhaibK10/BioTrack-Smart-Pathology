import { motion } from 'framer-motion';
import { C } from '../../lib/tokens.js';

const NAV = [
  ['overview',  'Overview',    'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6'],
  ['report',    'Full Report', 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'],
  ['trends',    'Trends',      'M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4z'],
  ['advisory',  'Advisory',    'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z'],
  ['source',    'Source Doc',  'M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z'],
];

export default function Sidebar({ data, tab, onTabChange, sysh, stats, sourceUrl }) {
  const pat = data?.patient || {};

  const navItems = NAV.filter(([id]) => id !== 'source' || sourceUrl);

  return (
    <div style={{ width: 230, flexShrink: 0, background: C.sidebar, display: 'flex', flexDirection: 'column', borderRight: '1px solid rgba(255,255,255,0.05)' }}>
      {/* Logo */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 8 }}>
        <svg width="24" height="24" viewBox="0 0 26 26" fill="none">
          <rect width="26" height="26" rx="7" fill={C.blue} />
          <path d="M7 13h3l2-5 3 10 2-5h2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span style={{ fontWeight: 900, fontSize: 13, color: '#F1F5F9', letterSpacing: -0.3 }}>BioTrack AI</span>
      </div>

      {/* Patient info */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(29,78,216,0.2)', border: '1px solid rgba(29,78,216,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: '#93C5FD', marginBottom: 10 }}>
          {(pat.name || '?')[0]}
        </div>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#F1F5F9', marginBottom: 2 }}>{pat.name || 'Patient'}</div>
        <div style={{ fontSize: 11, color: C.sidebarT }}>{pat.age ? pat.age + 'y ' : ''}{pat.sex || ''}</div>
        <div style={{ fontSize: 10, color: C.sidebarT, marginTop: 3 }}>{data?.report_date || ''}</div>
        <div style={{ fontSize: 10, color: C.sidebarT }}>{data?.lab_name || ''}</div>
        <div style={{ display: 'flex', gap: 5, marginTop: 10, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99, background: 'rgba(220,38,38,0.15)', color: '#FCA5A5' }}>{stats.abnormal} Abnormal</span>
          <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 99, background: 'rgba(217,119,6,0.15)', color: '#FDE68A' }}>{stats.critical_flags} Critical</span>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ padding: '8px 10px', flex: 1 }}>
        {navItems.map(([id, lbl, path]) => (
          <motion.button key={id} onClick={() => onTabChange(id)} whileHover={{ x: 3 }} transition={{ duration: 0.15 }} style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%', padding: '9px 12px', borderRadius: 8, background: tab === id ? 'rgba(255,255,255,0.08)' : 'transparent', border: 'none', cursor: 'pointer', color: tab === id ? '#F1F5F9' : C.sidebarT, fontSize: 13, fontWeight: tab === id ? 600 : 400, textAlign: 'left', marginBottom: 2 }}>
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" style={{ flexShrink: 0, opacity: tab === id ? 1 : 0.6 }}>
              <path d={path} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {lbl}
          </motion.button>
        ))}
      </nav>

      {/* System health */}
      <div style={{ padding: '14px 20px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1.5, color: C.sidebarT, textTransform: 'uppercase', marginBottom: 10 }}>System Health</div>
        {sysh.map((s, idx) => (
          <div key={s.name || idx} style={{ marginBottom: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
              <span style={{ fontSize: 10, color: C.sidebarT }}>{s.name}</span>
              <span style={{ fontSize: 10, fontWeight: 700, color: s.color || C.grn }}>{s.score}</span>
            </div>
            <div style={{ height: 2.5, background: 'rgba(255,255,255,0.08)', borderRadius: 99 }}>
              <div style={{ width: `${s.score || 0}%`, height: '100%', background: s.color || C.grn, borderRadius: 99, transition: `width 1.1s ease ${idx * 0.06}s` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
