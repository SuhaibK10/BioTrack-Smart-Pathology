import { jsPDF } from 'jspdf';

export function exportPDF(data) {
  const doc = new jsPDF('p', 'mm', 'a4');
  const W = 210, ml = 16, mr = W - 16;
  let y = 0;

  const nl  = (n = 6) => { y += n; };
  const hline = (col = [220, 225, 235]) => { doc.setDrawColor(...col); doc.line(ml, y, mr, y); nl(4); };
  const setF  = (sz, wt = 'normal', col = [30, 30, 30]) => {
    doc.setFontSize(sz); doc.setFont('helvetica', wt); doc.setTextColor(...col);
  };

  const pat    = data.patient       || {};
  const stats  = data.stats         || {};
  const adv    = data.advisory      || {};
  const abn    = (data.abnormal     || []).filter(Boolean);
  const sysh   = (data.system_health|| []).filter(Boolean);
  const alerts = (data.alerts       || []).filter(Boolean);

  // Header
  doc.setFillColor(15, 23, 42); doc.rect(0, 0, W, 26, 'F'); y = 10;
  setF(15, 'bold', [59, 130, 246]); doc.text('BioTrack', ml, y);
  doc.setFont('helvetica', 'normal'); doc.setTextColor(148, 163, 184);
  doc.text(' AI', ml + 26, y);
  setF(7.5, 'normal', [148, 163, 184]);
  doc.text('Clinical Pathology Intelligence', ml, y + 6);
  setF(7, 'normal', [100, 116, 139]);
  doc.text(
    `Generated: ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`,
    mr, y, { align: 'right' }
  );
  doc.text('For clinical decision support only', mr, y + 5, { align: 'right' });
  y = 34;

  // Patient info
  doc.setFillColor(241, 245, 249); doc.roundedRect(ml, y, mr - ml, 20, 3, 3, 'F');
  setF(10, 'bold', [15, 23, 42]); doc.text(`${pat.name || '—'}`, ml + 5, y + 8);
  setF(8, 'normal', [71, 85, 105]);
  doc.text(`${pat.age ? pat.age + 'y' : '—'} · ${pat.sex || '—'}`, ml + 5, y + 15);
  const mid = ml + (mr - ml) / 2 + 8;
  doc.text(`Lab: ${data.lab_name || '—'}`, mid, y + 8);
  doc.text(`Date: ${data.report_date || '—'}`, mid, y + 15);
  doc.text(`ID: ${data.patient_id_lab || '—'}`, mid + 55, y + 8);
  nl(26);

  // Stats strip
  const si = [
    { l: 'Tests',    v: String(stats.total            || 0), rgb: [29,  78, 216] },
    { l: 'Abnormal', v: String(stats.abnormal         || 0), rgb: [220, 38,  38] },
    { l: 'Critical', v: String(stats.critical_flags   || 0), rgb: [217,119,   6] },
    { l: 'Systems',  v: String(stats.systems_reviewed || 8), rgb: [5,  150, 105] },
  ];
  const bw = (mr - ml - 9) / 4;
  si.forEach((s, i) => {
    const bx = ml + i * (bw + 3);
    doc.setFillColor(241, 245, 249); doc.roundedRect(bx, y, bw, 14, 2, 2, 'F');
    doc.setFontSize(13); doc.setFont('helvetica', 'bold'); doc.setTextColor(...s.rgb);
    doc.text(s.v, bx + bw / 2, y + 8, { align: 'center' });
    doc.setFontSize(7); doc.setFont('helvetica', 'normal'); doc.setTextColor(100, 116, 139);
    doc.text(s.l, bx + bw / 2, y + 13, { align: 'center' });
  });
  nl(20);

  // Clinical summary
  if (adv.summary) {
    setF(9, 'bold', [15, 23, 42]); doc.text('AI Clinical Summary', ml, y); nl(5); hline();
    setF(8, 'normal', [71, 85, 105]);
    const ls = doc.splitTextToSize(adv.summary, mr - ml);
    doc.text(ls, ml, y); nl(ls.length * 4.6 + 4);
  }

  // Abnormal results
  if (abn.length) {
    if (y > 215) { doc.addPage(); y = 18; }
    setF(9, 'bold', [15, 23, 42]); doc.text(`Abnormal Results (${abn.length})`, ml, y); nl(5); hline();
    doc.setFillColor(226, 232, 240); doc.rect(ml, y - 2, mr - ml, 7, 'F');
    setF(7, 'bold', [71, 85, 105]);
    ['Test', 'Value', 'Unit', 'Reference', 'Status'].forEach((h, i) => {
      doc.text(h, ml + [0, 62, 92, 112, 158][i], y + 3);
    });
    nl(8);
    abn.forEach((m, i) => {
      if (!m) return;
      if (y > 268) { doc.addPage(); y = 18; }
      const rgb = m.status === 'HIGH' ? [220, 38, 38] : m.status === 'LOW' ? [217, 119, 6] : [5, 150, 105];
      if (i % 2 === 0) { doc.setFillColor(248, 250, 252); doc.rect(ml, y - 2, mr - ml, 7, 'F'); }
      setF(8, 'normal', [40, 50, 70]);    doc.text(m.name  || '', ml,       y + 3);
      doc.setFont('helvetica', 'bold'); doc.setTextColor(...rgb);
      doc.text(String(m.value || ''),    ml + 62,  y + 3);
      setF(7.5, 'normal', [100, 116, 139]);
      doc.text(m.unit || '',             ml + 92,  y + 3);
      doc.text(`${m.ref_low}–${m.ref_high}`, ml + 112, y + 3);
      doc.setFont('helvetica', 'bold'); doc.setTextColor(...rgb); doc.setFontSize(7);
      doc.text(m.status || '',           ml + 158, y + 3);
      nl(7);
    });
    nl(4);
  }

  // System health
  if (sysh.length) {
    if (y > 225) { doc.addPage(); y = 18; }
    setF(9, 'bold', [15, 23, 42]); doc.text('System Health', ml, y); nl(5); hline();
    sysh.forEach(s => {
      if (!s || y > 268) return;
      const rgb = s.score >= 70 ? [5, 150, 105] : s.score >= 50 ? [217, 119, 6] : [220, 38, 38];
      setF(8, 'normal', [71, 85, 105]); doc.text(s.name || '', ml, y + 3.5);
      doc.setFillColor(226, 232, 240); doc.roundedRect(ml + 52, y, 85, 4.5, 2, 2, 'F');
      doc.setFillColor(...rgb); doc.roundedRect(ml + 52, y, (s.score || 0) * 0.85, 4.5, 2, 2, 'F');
      doc.setFont('helvetica', 'bold'); doc.setTextColor(...rgb); doc.setFontSize(8);
      doc.text(`${s.score || 0}`, ml + 141, y + 3.5);
      nl(8);
    });
    nl(4);
  }

  // Priority alerts
  if (alerts.length) {
    if (y > 230) { doc.addPage(); y = 18; }
    setF(9, 'bold', [15, 23, 42]); doc.text(`Clinical Findings (${alerts.length})`, ml, y); nl(5); hline();
    alerts.forEach(f => {
      if (!f || y > 268) return;
      const rgb = f.severity === 'critical' ? [220, 38, 38] : f.severity === 'high' ? [217, 119, 6] : [29, 78, 216];
      setF(8, 'bold', [...rgb]); doc.text(f.title || '', ml, y + 3.5);
      setF(7.5, 'normal', [100, 116, 139]);
      doc.text(`${f.marker || ''}: ${f.value} ${f.unit || ''}`, ml + 5, y + 9.5);
      const detail = doc.splitTextToSize(f.detail || '', mr - ml - 5);
      setF(7.5, 'normal', [80, 90, 110]); doc.text(detail.slice(0, 2), ml + 5, y + 14.5);
      nl(detail.length > 1 ? 22 : 16);
    });
  }

  // Footer
  if (y < 274) y = 274;
  doc.setDrawColor(226, 232, 240); doc.line(ml, y, mr, y);
  setF(6.5, 'normal', [148, 163, 184]);
  doc.text('BioTrack AI — For clinical decision support only. Not a substitute for physician diagnosis.', ml, y + 5);
  doc.text('Supervised by Prof. Nishat Afroz · Dean, Dept. of Pathology · JNMC · AMU', mr, y + 5, { align: 'right' });

  const safeName = (pat.name || 'report').replace(/\s+/g, '_');
  const safeDate = (data.report_date || 'report').replace(/\s+/g, '_');
  doc.save(`BioTrack_${safeName}_${safeDate}.pdf`);
}
