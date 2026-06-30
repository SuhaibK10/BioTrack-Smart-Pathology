import { useState, useEffect } from 'react';

export function useCount(target, ms = 1000, go = true) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!go) return;
    const n   = parseFloat(String(target) || '0') || 0;
    const dec = String(target).includes('.')
      ? (String(target).split('.')[1] || '').length
      : 0;
    let start = null;

    const tick = t => {
      if (!start) start = t;
      const progress = Math.min((t - start) / ms, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      setValue(+(n * eased).toFixed(dec));
      if (progress < 1) requestAnimationFrame(tick);
      else setValue(target);
    };

    requestAnimationFrame(tick);
  }, [go, target, ms]);

  return value;
}
