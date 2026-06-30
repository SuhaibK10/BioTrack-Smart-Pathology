function histKey(name) {
  return `biotrack_h_${(name || 'anon').toLowerCase().replace(/\s+/g, '_')}`;
}

export function saveHistory(patientName, data) {
  if (!patientName) return;
  try {
    const key = histKey(patientName);
    const arr = JSON.parse(localStorage.getItem(key) || '[]');
    arr.push({
      date: data.report_date || new Date().toLocaleDateString(),
      biomarkers: (data.biomarkers || []).map(b => ({ name: b.name, value: b.value })),
    });
    if (arr.length > 20) arr.shift();
    localStorage.setItem(key, JSON.stringify(arr));
  } catch (_) {}
}

export function loadPrevious(patientName) {
  try {
    const arr = JSON.parse(localStorage.getItem(histKey(patientName)) || '[]');
    return arr.length >= 2 ? arr[arr.length - 2] : null;
  } catch (_) {
    return null;
  }
}
