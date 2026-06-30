export default function TrendChip({ trend }) {
  if (!trend) return null;
  return (
    <span style={{
      display:      'inline-flex',
      alignItems:   'center',
      gap:          1,
      fontSize:     10,
      fontWeight:   700,
      padding:      '1px 6px',
      borderRadius: 99,
      background:   `${trend.color}18`,
      color:        trend.color,
    }}>
      {trend.dir}{trend.pct && ` ${trend.pct}%`}
    </span>
  );
}
