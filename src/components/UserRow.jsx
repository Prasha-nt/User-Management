const DEPT_STYLES = {
  Engineering: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200 hover:bg-blue-600 hover:text-white hover:ring-blue-600 hover:shadow-sm hover:shadow-blue-200',
  IT:          'bg-violet-50 text-violet-700 ring-1 ring-violet-200 hover:bg-violet-600 hover:text-white hover:ring-violet-600 hover:shadow-sm hover:shadow-violet-200',
  Sales:       'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-600 hover:text-white hover:ring-emerald-600 hover:shadow-sm hover:shadow-emerald-200',
  HR:          'bg-pink-50 text-pink-700 ring-1 ring-pink-200 hover:bg-pink-600 hover:text-white hover:ring-pink-600 hover:shadow-sm hover:shadow-pink-200',
  Marketing:   'bg-orange-50 text-orange-700 ring-1 ring-orange-200 hover:bg-orange-600 hover:text-white hover:ring-orange-600 hover:shadow-sm hover:shadow-orange-200',
  Finance:     'bg-amber-50 text-amber-700 ring-1 ring-amber-200 hover:bg-amber-500 hover:text-white hover:ring-amber-500 hover:shadow-sm hover:shadow-amber-200',
  Operations:  'bg-cyan-50 text-cyan-700 ring-1 ring-cyan-200 hover:bg-cyan-600 hover:text-white hover:ring-cyan-600 hover:shadow-sm hover:shadow-cyan-200',
};

const AVATAR_COLORS = [
  'from-violet-500 to-purple-600',
  'from-emerald-500 to-teal-600',
  'from-amber-500 to-orange-600',
  'from-rose-500 to-pink-600',
  'from-cyan-500 to-blue-600',
  'from-indigo-500 to-violet-600',
  'from-green-500 to-emerald-600',
];

function Avatar({ firstName, lastName, index }) {
  const initials = `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase();
  const gradient = AVATAR_COLORS[index % AVATAR_COLORS.length];
  return (
    <span className={`inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br ${gradient} text-white text-xs font-bold flex-shrink-0 shadow-sm group-hover:scale-110 group-hover:shadow-lg group-hover:rotate-3 active:scale-95 transition-all duration-200 cursor-default select-none`}>
      {initials}
    </span>
  );
}

export default function UserRow({ user, index, onEdit, onDelete }) {
  const deptClass = DEPT_STYLES[user.department] ?? 'bg-slate-100 text-slate-600 ring-1 ring-slate-200 hover:bg-slate-600 hover:text-white';

  return (
    <tr className="group hover:bg-violet-50/50 active:bg-violet-100/60 transition-all duration-150 border-l-4 border-transparent hover:border-violet-500 active:border-violet-700">
      <td className="px-5 py-4">
        <span className="text-xs font-mono font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md group-hover:bg-violet-100 group-hover:text-violet-600 transition-colors duration-150 select-none">
          #{user.id}
        </span>
      </td>
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <Avatar firstName={user.firstName} lastName={user.lastName} index={index} />
          <span className="font-semibold text-slate-800 group-hover:text-violet-700 transition-colors duration-150">{user.firstName}</span>
        </div>
      </td>
      <td className="px-5 py-4 text-slate-600 font-medium group-hover:text-slate-900 transition-colors duration-150">{user.lastName}</td>
      <td className="px-5 py-4">
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 group-hover:text-violet-400 transition-colors duration-150" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span className="text-slate-500 text-xs group-hover:text-slate-700 transition-colors duration-150">{user.email}</span>
        </div>
      </td>
      <td className="px-5 py-4">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold cursor-default transition-all duration-200 active:scale-95 ${deptClass}`}>
          {user.department}
        </span>
      </td>
      <td className="px-5 py-4">
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => onEdit(user)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-violet-700 bg-violet-50 border border-violet-200 rounded-lg
              hover:bg-violet-600 hover:text-white hover:border-violet-600 hover:shadow-lg hover:shadow-violet-200 hover:-translate-y-0.5
              active:bg-violet-800 active:scale-95 active:translate-y-0 active:shadow-none
              transition-all duration-150"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit
          </button>
          <button
            onClick={() => onDelete(user.id)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg
              hover:bg-rose-600 hover:text-white hover:border-rose-600 hover:shadow-lg hover:shadow-rose-200 hover:-translate-y-0.5
              active:bg-rose-800 active:scale-95 active:translate-y-0 active:shadow-none
              transition-all duration-150"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}
