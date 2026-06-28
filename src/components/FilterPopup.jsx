import { useState, useEffect, useRef } from 'react';
import { DEPARTMENTS } from '../utils/constants';

export default function FilterPopup({ filters, onApply, onClear, onClose }) {
  const [local, setLocal] = useState({ ...filters });
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose();
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  const set = (field, value) => setLocal(prev => ({ ...prev, [field]: value }));

  const inputClass = "w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 placeholder-slate-400 bg-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent focus:shadow-md hover:border-violet-300 hover:shadow-sm active:ring-violet-600";

  return (
    <div
      ref={ref}
      className="absolute top-full left-0 mt-2 w-76 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 p-5 min-w-[300px]"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="bg-violet-100 rounded-lg p-1.5 hover:bg-violet-200 hover:scale-110 active:scale-95 transition-all duration-150 cursor-default">
            <svg className="w-4 h-4 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
          </div>
          <h3 className="text-sm font-bold text-slate-800">Filter Users</h3>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 p-1.5 rounded-lg hover:text-rose-500 hover:bg-rose-50 hover:scale-110 active:scale-90 active:bg-rose-100 transition-all duration-150"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="space-y-3">
        {[
          { field: 'firstName', label: 'First Name', placeholder: 'e.g. John' },
          { field: 'lastName', label: 'Last Name', placeholder: 'e.g. Doe' },
          { field: 'email', label: 'Email', placeholder: 'e.g. john@company.com' },
        ].map(({ field, label, placeholder }) => (
          <div key={field}>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{label}</label>
            <input
              type="text"
              value={local[field]}
              onChange={e => set(field, e.target.value)}
              placeholder={placeholder}
              className={inputClass}
            />
          </div>
        ))}
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">Department</label>
          <select
            value={local.department}
            onChange={e => set('department', e.target.value)}
            className={inputClass}
          >
            <option value="">All Departments</option>
            {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>
      </div>

      <div className="flex gap-2 mt-5">
        <button
          onClick={() => { setLocal({ firstName: '', lastName: '', email: '', department: '' }); onClear(); }}
          className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600
            hover:bg-slate-100 hover:border-slate-300 hover:text-slate-800 hover:-translate-y-0.5 hover:shadow-sm
            active:bg-slate-200 active:scale-95 active:translate-y-0
            transition-all duration-150"
        >
          Clear All
        </button>
        <button
          onClick={() => onApply(local)}
          className="flex-1 px-3 py-2 bg-violet-600 text-white rounded-xl text-sm font-semibold shadow-sm shadow-violet-200
            hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-300 hover:-translate-y-0.5 hover:scale-105
            active:bg-violet-800 active:scale-95 active:translate-y-0 active:shadow-none
            transition-all duration-150"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
}
