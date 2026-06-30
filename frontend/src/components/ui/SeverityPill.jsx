import { sc, scL } from '../../lib/tokens.js';

export default function SeverityPill({ status }) {
  const s = status || 'NORMAL';
  return (
    <span style={{
      fontSize:   10,
      fontWeight: 700,
      padding:    '2px 8px',
      borderRadius: 99,
      background: scL(s),
      color:      sc(s),
    }}>
      {s}
    </span>
  );
}
