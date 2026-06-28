export default function Header({ onAddUser, onImportCSV }) {
  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-violet-900 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
        <div className="flex items-center gap-4 group cursor-default select-none">
          <div className="bg-violet-500 bg-opacity-30 border border-violet-400 border-opacity-40 rounded-xl p-2.5
            group-hover:bg-opacity-50 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-violet-800
            active:scale-95 active:rotate-0 transition-all duration-300">
            <svg className="w-7 h-7 text-violet-200 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight group-hover:text-violet-200 transition-colors duration-200">User Management</h1>
            <p className="text-xs text-violet-300 mt-0.5 group-hover:text-violet-100 transition-colors duration-200">Admin Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Import CSV */}
          <button
            onClick={onImportCSV}
            className="flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm font-semibold px-4 py-2.5 rounded-xl
              hover:bg-white/20 hover:border-white/40 hover:shadow-lg hover:shadow-violet-900/40 hover:-translate-y-0.5 hover:scale-105
              active:bg-white/5 active:scale-95 active:translate-y-0 active:shadow-none
              transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            Import CSV
          </button>

          {/* Add User */}
          <button
            onClick={onAddUser}
            className="flex items-center gap-2 bg-violet-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-violet-900/40
              hover:bg-violet-400 hover:shadow-xl hover:shadow-violet-700/50 hover:-translate-y-1 hover:scale-105
              active:bg-violet-700 active:scale-95 active:translate-y-0 active:shadow-md
              transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            Add User
          </button>
        </div>
      </div>
    </header>
  );
}
