import { useState, useEffect, useRef } from 'react';
import { validateForm } from '../utils/validators';
import { DEPARTMENTS } from '../utils/constants';

const EMPTY_FORM = { firstName: '', lastName: '', email: '', department: '' };

function Field({ label, error, children }) {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5">{label}</label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

export default function UserForm({ user, onSave, onClose }) {
  const isEdit = !!user;
  const [form, setForm] = useState(isEdit ? { ...user } : { ...EMPTY_FORM });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const firstInputRef = useRef(null);

  useEffect(() => {
    firstInputRef.current?.focus();
  }, []);

  const set = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateForm(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitting(true);
    await onSave({ ...form });
    setSubmitting(false);
  };

  const inputClass = (field) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm transition-all duration-200 text-slate-700 placeholder-slate-400
     hover:border-violet-300 hover:shadow-sm
     focus:outline-none focus:ring-2 focus:border-transparent focus:shadow-md
     active:ring-2
     ${errors[field]
       ? 'border-rose-400 focus:ring-rose-400 focus:shadow-rose-100 bg-rose-50/30'
       : 'border-slate-200 focus:ring-violet-500 focus:shadow-violet-100 bg-white'
     }`;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-slate-900 to-violet-900 px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white">
                {isEdit ? 'Edit User' : 'Add New User'}
              </h2>
              <p className="text-xs text-violet-300 mt-0.5">
                {isEdit ? 'Update the user details below.' : 'Fill in the details to create a new user.'}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-violet-300
                hover:text-white hover:bg-white/10 hover:scale-110 hover:rotate-90
                active:scale-90 active:bg-white/20
                transition-all duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Field label="First Name *" error={errors.firstName}>
              <input ref={firstInputRef} type="text" value={form.firstName}
                onChange={e => set('firstName', e.target.value)}
                placeholder="e.g. John" className={inputClass('firstName')} />
            </Field>
            <Field label="Last Name *" error={errors.lastName}>
              <input type="text" value={form.lastName}
                onChange={e => set('lastName', e.target.value)}
                placeholder="e.g. Doe" className={inputClass('lastName')} />
            </Field>
          </div>

          <Field label="Email Address *" error={errors.email}>
            <input type="email" value={form.email}
              onChange={e => set('email', e.target.value)}
              placeholder="e.g. john.doe@company.com" className={inputClass('email')} />
          </Field>

          <Field label="Department *" error={errors.department}>
            <select value={form.department}
              onChange={e => set('department', e.target.value)}
              className={inputClass('department')}>
              <option value="">Select a department</option>
              {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </Field>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600
                hover:bg-slate-100 hover:border-slate-400 hover:text-slate-800 hover:-translate-y-0.5 hover:shadow-sm
                active:bg-slate-200 active:scale-95 active:translate-y-0
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-all duration-150"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-4 py-2.5 bg-violet-600 text-white rounded-xl text-sm font-semibold
                shadow-sm shadow-violet-200
                hover:bg-violet-500 hover:shadow-lg hover:shadow-violet-300 hover:-translate-y-0.5 hover:scale-105
                active:bg-violet-800 active:scale-95 active:translate-y-0 active:shadow-none
                disabled:bg-violet-400 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0
                transition-all duration-150 flex items-center justify-center gap-2"
            >
              {submitting && (
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {submitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Create User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
