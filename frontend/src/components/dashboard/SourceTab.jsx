import { C } from '../../lib/tokens.js';

export default function SourceTab({ sourceUrl }) {
  if (!sourceUrl) return null;
  return (
    <div style={{ height: '100%', padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.t3, letterSpacing: 1.5, textTransform: 'uppercase' }}>Original Report Document</div>
        <a href={sourceUrl} download="report" style={{ fontSize: 12, color: C.blue, textDecoration: 'none', padding: '5px 14px', border: `1px solid ${C.blueB}`, borderRadius: 6, background: C.blueL }}>↓ Download</a>
      </div>
      <iframe src={sourceUrl} style={{ flex: 1, border: `1px solid ${C.border}`, borderRadius: 10, background: '#fff', minHeight: 500 }} title="Original report" />
    </div>
  );
}
