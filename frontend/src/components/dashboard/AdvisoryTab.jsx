import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { C } from '../../lib/tokens.js';

export default function AdvisoryTab({ adv }) {
  const [open, setOpen] = useState(null);
  const summary  = adv?.summary  || '';
  const sections = Array.isArray(adv?.sections) ? adv.sections.filter(Boolean) : [];

  return (
    <div style={{ padding: '24px 28px', maxWidth: 760 }}>
      <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderLeft: `4px solid ${C.red}`, borderRadius: 12, padding: '18px 22px', marginBottom: 20 }}>
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: C.red, textTransform: 'uppercase', marginBottom: 10 }}>AI Clinical Narrative</div>
        <p style={{ fontSize: 13, color: C.t2, lineHeight: 1.9, margin: 0 }}>{summary}</p>
      </div>

      {sections.map((s, i) => {
        if (!s) return null;
        const color  = s.color || C.border;
        const isOpen = open === i;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }}
            style={{ background: C.surface, border: `1px solid ${C.border}`, borderLeft: `3px solid ${color}`, borderRadius: 10, overflow: 'hidden', marginBottom: 8 }}
          >
            <motion.div
              onClick={() => setOpen(isOpen ? null : i)}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 18px', cursor: 'pointer' }}
            >
              <span style={{ fontSize: 15 }}>{s.icon || ''}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: C.t1 }}>{s.key || ''}</span>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 4, background: `${color}18`, color }}>{s.tag || ''}</span>
                </div>
                <div style={{ fontSize: 10, color: C.t3, marginTop: 2, fontFamily: 'monospace' }}>{s.values || ''}</div>
              </div>
              <svg width="14" height="14" fill="none" viewBox="0 0 14 14" style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform .2s', flexShrink: 0 }}>
                <path d="M3 5l4 4 4-4" stroke={C.t3} strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </motion.div>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{ padding: '4px 18px 16px 48px', borderTop: `1px solid ${C.border}` }}>
                    {(Array.isArray(s.recs) ? s.recs : []).map((r, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: j * 0.06 }}
                        style={{ display: 'flex', gap: 10, marginTop: 10 }}
                      >
                        <span style={{ color, fontSize: 11, flexShrink: 0, marginTop: 3, fontWeight: 700 }}>→</span>
                        <span style={{ fontSize: 12, color: C.t2, lineHeight: 1.75 }}>{r}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}

      <div style={{ marginTop: 16, padding: '10px 14px', borderRadius: 8, background: C.bg, border: `1px solid ${C.border}`, fontSize: 10, color: C.t3, lineHeight: 1.65 }}>
        AI-generated for clinical decision support only. Not a substitute for physician diagnosis.
      </div>
    </div>
  );
}
