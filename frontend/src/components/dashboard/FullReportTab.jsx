import { useState } from 'react';
import { C, sc, scL } from '../../lib/tokens.js';
import { getTrend } from '../../lib/trends.js';
import RefBar from '../ui/RefBar.jsx';
import SeverityPill from '../ui/SeverityPill.jsx';
import TrendChip from '../ui/TrendChip.jsx';

export default function FullReportTab({ bm, reportDate, prevBm }) {
  const [filter, setFilter] = useState('all');

  const groups = {};
  bm.filter(Boolean).forEach(b => {
    const g = b.group || 'General';
    if (!groups[g]) groups[g] = [];
    groups[g].push(b);
  });

  return (
    <div style={{ padding: '24px 28px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.t3, letterSpacing: 1.5, textTransform: 'uppercase' }}>
          Complete Panel · {reportDate || ''} · {bm.length} Tests
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {[['all', 'All'], ['abn', 'Abnormal only']].map(([id, lbl]) => (
            <button key={id} onClick={() => setFilter(id)} style={{ padding: '5px 14px', borderRadius: 6, fontSize: 11, fontWeight: filter === id ? 700 : 400, border: `1px solid ${filter === id ? C.blue : C.border}`, cursor: 'pointer', background: filter === id ? C.blueL : C.surface, color: filter === id ? C.blue : C.t2 }}>
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {Object.entries(groups).map(([grp, rows]) => {
        const show = filter === 'all' ? rows : rows.filter(r => r && r.status !== 'NORMAL');
        if (!show.length) return null;
        return (
          <div key={grp} style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2, color: C.blue, textTransform: 'uppercase', marginBottom: 8 }}>{grp}</div>
            <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 10, overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: C.bg }}>
                    {['Test', 'Value', 'Unit', 'Ref Range', '', 'Trend', 'Status'].map(h => (
                      <th key={h} style={{ padding: '9px 16px', textAlign: 'left', fontSize: 9, letterSpacing: 1.5, textTransform: 'uppercase', color: C.t3, fontWeight: 700, borderBottom: `1px solid ${C.border}` }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {show.filter(Boolean).map((m, i) => {
                    const trend = getTrend(m.name, m.value, prevBm, m.status);
                    return (
                      <tr key={i} style={{ borderBottom: i < show.length - 1 ? `1px solid ${C.border}` : 'none', background: m.status !== 'NORMAL' ? scL(m.status) : C.surface }}>
                        <td style={{ padding: '10px 16px', fontSize: 12, color: m.status !== 'NORMAL' ? C.t1 : C.t2, fontWeight: m.status !== 'NORMAL' ? 600 : 400 }}>{m.name || ''}</td>
                        <td style={{ padding: '10px 16px', fontSize: 13, fontWeight: 800, color: sc(m.status || 'NORMAL'), fontFamily: 'monospace' }}>{m.value}</td>
                        <td style={{ padding: '10px 16px', fontSize: 11, color: C.t3 }}>{m.unit || ''}</td>
                        <td style={{ padding: '10px 16px', fontSize: 11, color: C.t3, fontFamily: 'monospace' }}>{m.ref_low}–{m.ref_high}</td>
                        <td style={{ padding: '10px 16px', width: 80 }}><RefBar value={m.value || 0} low={m.ref_low} high={m.ref_high} status={m.status || 'NORMAL'} /></td>
                        <td style={{ padding: '10px 16px' }}><TrendChip trend={trend} /></td>
                        <td style={{ padding: '10px 16px' }}><SeverityPill status={m.status || 'NORMAL'} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}
