const DEPT_COLORS = {
  Engineering: 'bg-blue-100 text-blue-700',
  IT: 'bg-indigo-100 text-indigo-700',
  Sales: 'bg-green-100 text-green-700',
  HR: 'bg-pink-100 text-pink-700',
  Marketing: 'bg-orange-100 text-orange-700',
  Finance: 'bg-yellow-100 text-yellow-700',
  Operations: 'bg-purple-100 text-purple-700',
};

function Avatar({ firstName, lastName }) {
  const initials = `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase();
  const colors = ['bg-indigo-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 'bg-cyan-500', 'bg-violet-500'];
  const color = colors[(firstName.charCodeAt(0) ?? 0) % colors.length];
  return (
    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-white text-xs font-semibold flex-shrink-0 ${color}`}>
      {initials}
    </span>
  );
}

export default function UserRow({ user, onEdit, onDelete }) {
  const deptClass = DEPT_COLORS[user.department] ?? 'bg-gray-100 text-gray-700';

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-4 py-3 text-gray-500 font-mono text-xs">{user.id}</td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2">
          <Avatar firstName={user.firstName} lastName={user.lastName} />
          <span className="font-medium text-gray-900">{user.firstName}</span>
        </div>
      </td>
      <td className="px-4 py-3 text-gray-700">{user.lastName}</td>
      <td className="px-4 py-3 text-gray-600 text-xs">{user.email}</td>
      <td className="px-4 py-3">
        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${deptClass}`}>
          {user.department}
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => onEdit(user)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit
          </button>
          <button
            onClick={() => onDelete(user.id)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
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
