import { useState, useRef, useCallback } from 'react';
import { validateForm } from '../utils/validators';
import { DEPARTMENTS } from '../utils/constants';

const parseCSV = (text) => {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h =>
    h.trim().toLowerCase().replace(/[\s_-]+/g, '')
  );

  return lines.slice(1).filter(l => l.trim()).map((line, index) => {
    // Handle quoted CSV fields
    const values = [];
    let cur = '', inQ = false;
    for (const ch of line) {
      if (ch === '"') inQ = !inQ;
      else if (ch === ',' && !inQ) { values.push(cur.trim()); cur = ''; }
      else cur += ch;
    }
    values.push(cur.trim());

    const raw = {};
    headers.forEach((h, i) => { raw[h] = values[i] || ''; });

    const normalized = {
      firstName:  raw.firstname  || raw.fname || raw.first || '',
      lastName:   raw.lastname   || raw.lname || raw.last  || '',
      email:      raw.email      || raw.mail  || '',
      department: raw.department || raw.dept  || raw.team  || 'IT',
    };

    // Auto-capitalize first letter
    normalized.firstName = normalized.firstName.charAt(0).toUpperCase() + normalized.firstName.slice(1);
    normalized.lastName  = normalized.lastName.charAt(0).toUpperCase()  + normalized.lastName.slice(1);

    // If department value doesn't match known list, default to IT
    if (!DEPARTMENTS.includes(normalized.department)) normalized.department = 'IT';

    const errors = validateForm(normalized);
    return {
      ...normalized,
      _row: index + 2,
      _valid: Object.keys(errors).length === 0,
      _errors: errors,
    };
  });
};

const DEPT_COLORS = {
  Engineering: 'bg-blue-100 text-blue-700',
  IT:          'bg-violet-100 text-violet-700',
  Sales:       'bg-emerald-100 text-emerald-700',
  HR:          'bg-pink-100 text-pink-700',
  Marketing:   'bg-orange-100 text-orange-700',
  Finance:     'bg-amber-100 text-amber-700',
  Operations:  'bg-cyan-100 text-cyan-700',
};

export default function CSVImport({ onImport, onClose }) {
  const [step, setStep] = useState('upload'); // upload | preview
  const [rows, setRows] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');
  const fileRef = useRef(null);

  const processFile = (file) => {
    if (!file) return;
    if (!file.name.endsWith('.csv')) {
      setError('Please upload a valid .csv file.');
      return;
    }
    setFileName(file.name);
    setError('');
    const reader = new FileReader();
    reader.onload = (e) => {
      const parsed = parseCSV(e.target.result);
      if (parsed.length === 0) {
        setError('CSV is empty or has no data rows.');
        return;
      }
      setRows(parsed);
      setStep('preview');
    };
    reader.readAsText(file);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    processFile(e.dataTransfer.files[0]);
  }, []);

  const validRows  = rows.filter(r => r._valid);
  const invalidRows = rows.filter(r => !r._valid);

  const handleImport = () => {
    onImport(validRows.map(({ _row, _valid, _errors, ...user }) => user));
    onClose();
  };

  const downloadTemplate = () => {
    const csv = 'firstName,lastName,email,department\nJohn,Doe,john@example.com,Engineering\nJane,Smith,jane@example.com,IT';
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'users-template.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden max-h-[90vh] flex flex-col">

        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-violet-900 px-6 py-5 flex items-center justify-between flex-shrink-0">
          <div>
            <h2 className="text-lg font-bold text-white">Import Users via CSV</h2>
            <p className="text-xs text-violet-300 mt-0.5">
              {step === 'upload' ? 'Upload a CSV file to bulk-import users.' : `${rows.length} rows found — ${validRows.length} valid, ${invalidRows.length} invalid`}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-violet-300 hover:text-white hover:bg-white/10 hover:scale-110 hover:rotate-90 active:scale-90 transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Step indicator */}
        <div className="flex border-b border-slate-100 flex-shrink-0">
          {['upload', 'preview'].map((s, i) => (
            <div key={s} className={`flex-1 py-2.5 text-center text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${step === s ? 'text-violet-700 border-b-2 border-violet-600 bg-violet-50/50' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold ${step === s ? 'bg-violet-600 text-white' : 'bg-slate-200 text-slate-500'}`}>{i + 1}</span>
              {s === 'upload' ? 'Upload File' : 'Preview & Import'}
            </div>
          ))}
        </div>

        <div className="overflow-y-auto flex-1">
          {step === 'upload' && (
            <div className="p-6 space-y-4">
              {/* Drop zone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileRef.current?.click()}
                className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-200
                  ${dragging
                    ? 'border-violet-500 bg-violet-50 scale-[1.01] shadow-lg shadow-violet-100'
                    : 'border-slate-300 bg-slate-50 hover:border-violet-400 hover:bg-violet-50/50 hover:shadow-md'
                  }`}
              >
                <div className={`p-4 rounded-2xl transition-all duration-200 ${dragging ? 'bg-violet-200 scale-110' : 'bg-slate-200'}`}>
                  <svg className={`w-10 h-10 transition-colors duration-200 ${dragging ? 'text-violet-600' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-slate-700">Drag & drop your CSV file here</p>
                  <p className="text-xs text-slate-400 mt-1">or <span className="text-violet-600 font-semibold">click to browse</span></p>
                </div>
                <p className="text-xs text-slate-400">Supported format: .csv</p>
              </div>
              <input ref={fileRef} type="file" accept=".csv" className="hidden" onChange={e => processFile(e.target.files[0])} />

              {error && (
                <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl px-4 py-3 text-sm">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  </svg>
                  {error}
                </div>
              )}

              {/* Expected format */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-bold text-slate-600 uppercase tracking-wide">Expected CSV Format</p>
                  <button
                    onClick={downloadTemplate}
                    className="text-xs text-violet-600 font-semibold hover:text-violet-800 hover:underline active:text-violet-900 transition-colors flex items-center gap-1"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download Template
                  </button>
                </div>
                <pre className="text-xs text-slate-600 font-mono bg-white border border-slate-200 rounded-lg p-3 overflow-x-auto">{`firstName,lastName,email,department\nJohn,Doe,john@example.com,Engineering\nJane,Smith,jane@example.com,IT`}</pre>
                <p className="text-xs text-slate-400 mt-2">
                  Supported departments: {DEPARTMENTS.join(', ')}
                </p>
              </div>
            </div>
          )}

          {step === 'preview' && (
            <div className="p-6 space-y-4">
              {/* Summary cards */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Total Rows', value: rows.length, color: 'bg-slate-50 border-slate-200 text-slate-700' },
                  { label: 'Valid', value: validRows.length, color: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
                  { label: 'Invalid', value: invalidRows.length, color: 'bg-rose-50 border-rose-200 text-rose-700' },
                ].map(c => (
                  <div key={c.label} className={`border rounded-xl p-3 text-center ${c.color}`}>
                    <p className="text-2xl font-bold">{c.value}</p>
                    <p className="text-xs font-semibold mt-0.5 opacity-70">{c.label}</p>
                  </div>
                ))}
              </div>

              {/* Preview table */}
              <div className="border border-slate-200 rounded-xl overflow-hidden">
                <div className="overflow-x-auto max-h-64">
                  <table className="w-full text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 sticky top-0">
                      <tr>
                        <th className="px-3 py-2.5 text-left font-bold text-slate-500 uppercase tracking-wide">Row</th>
                        <th className="px-3 py-2.5 text-left font-bold text-slate-500 uppercase tracking-wide">Status</th>
                        <th className="px-3 py-2.5 text-left font-bold text-slate-500 uppercase tracking-wide">First Name</th>
                        <th className="px-3 py-2.5 text-left font-bold text-slate-500 uppercase tracking-wide">Last Name</th>
                        <th className="px-3 py-2.5 text-left font-bold text-slate-500 uppercase tracking-wide">Email</th>
                        <th className="px-3 py-2.5 text-left font-bold text-slate-500 uppercase tracking-wide">Department</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {rows.map((row) => (
                        <tr key={row._row} className={row._valid ? 'bg-white hover:bg-emerald-50/40' : 'bg-rose-50/40 hover:bg-rose-50'}>
                          <td className="px-3 py-2 font-mono text-slate-400">{row._row}</td>
                          <td className="px-3 py-2">
                            {row._valid ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                </svg>
                                Valid
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-rose-600 font-semibold" title={Object.values(row._errors).join(', ')}>
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                Invalid
                              </span>
                            )}
                          </td>
                          <td className={`px-3 py-2 font-medium ${row._errors?.firstName ? 'text-rose-500' : 'text-slate-700'}`}>{row.firstName || <span className="text-slate-300 italic">empty</span>}</td>
                          <td className={`px-3 py-2 font-medium ${row._errors?.lastName ? 'text-rose-500' : 'text-slate-700'}`}>{row.lastName || <span className="text-slate-300 italic">empty</span>}</td>
                          <td className={`px-3 py-2 ${row._errors?.email ? 'text-rose-500' : 'text-slate-500'}`}>{row.email || <span className="text-slate-300 italic">empty</span>}</td>
                          <td className="px-3 py-2">
                            <span className={`px-2 py-0.5 rounded-md text-xs font-semibold ${DEPT_COLORS[row.department] ?? 'bg-slate-100 text-slate-600'}`}>
                              {row.department}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {invalidRows.length > 0 && (
                <p className="text-xs text-slate-500 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  ⚠️ {invalidRows.length} invalid row{invalidRows.length > 1 ? 's' : ''} will be skipped. Only valid rows will be imported.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex gap-3 flex-shrink-0">
          {step === 'preview' && (
            <button
              onClick={() => { setStep('upload'); setRows([]); setFileName(''); }}
              className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600
                hover:bg-white hover:border-slate-400 hover:-translate-y-0.5 hover:shadow-sm
                active:scale-95 active:translate-y-0
                transition-all duration-150"
            >
              ← Back
            </button>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600
              hover:bg-white hover:border-slate-400 hover:-translate-y-0.5 hover:shadow-sm
              active:scale-95 active:translate-y-0
              transition-all duration-150"
          >
            Cancel
          </button>
          {step === 'preview' && validRows.length > 0 && (
            <button
              onClick={handleImport}
              className="flex-1 px-4 py-2.5 bg-violet-600 text-white rounded-xl text-sm font-semibold
                shadow-sm shadow-violet-200
                hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-300 hover:-translate-y-0.5 hover:scale-105
                active:bg-violet-800 active:scale-95 active:translate-y-0 active:shadow-none
                transition-all duration-150 flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Import {validRows.length} User{validRows.length > 1 ? 's' : ''}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
