import { C } from './tokens.js';

export function getTrend(bmName, currentVal, prevBiomarkers, currentStatus) {
  if (!prevBiomarkers || !Array.isArray(prevBiomarkers)) return null;
  const prev = prevBiomarkers.find(b => b.name === bmName);
  if (!prev || prev.value === undefined) return null;

  const delta = currentVal - prev.value;
  if (Math.abs(delta) < 0.0001) return null;

  let improving;
  if (currentStatus === 'HIGH')      improving = delta < 0;
  else if (currentStatus === 'LOW')  improving = delta > 0;
  else                               improving = null;

  const pct = prev.value !== 0
    ? Math.abs((delta / prev.value) * 100).toFixed(1)
    : null;

  return {
    delta,
    pct,
    dir:   delta > 0 ? '↑' : '↓',
    color: improving === null ? C.blue : improving ? C.grn : C.red,
  };
}
