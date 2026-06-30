import { C, sc, scB } from '../../lib/tokens.js';

export default function RefBar({ value, low, high, status }) {
  const lo     = low  || 0;
  const hi     = high || 1;
  const margin = (hi - lo) * 0.65;
  const min    = lo - margin;
  const max    = hi + margin;
  const total  = max - min;

  const lowPct = ((lo - min) / total) * 100;
  const hiPct  = ((hi - min) / total) * 100;
  const valPct = Math.max(2, Math.min(98, ((value - min) / total) * 100));
  const color  = sc(status || 'NORMAL');

  return (
    <div style={{ position: 'relative', height: 6, borderRadius: 99, background: C.border, margin: '8px 0 2px' }}>
      {/* Normal range highlight */}
      <div style={{
        position: 'absolute',
        left:     `${lowPct}%`,
        width:    `${hiPct - lowPct}%`,
        height:   '100%',
        background: scB(status || 'NORMAL'),
        opacity:  0.4,
        borderRadius: 99,
      }} />
      {/* Value marker */}
      <div style={{
        position:  'absolute',
        left:      `${valPct}%`,
        top:       '50%',
        transform: 'translate(-50%, -50%)',
        width:     11,
        height:    11,
        borderRadius: '50%',
        background: color,
        border:    '2.5px solid white',
        boxShadow: '0 1px 4px rgba(0,0,0,0.18)',
        zIndex:    2,
      }} />
    </div>
  );
}
