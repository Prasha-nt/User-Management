export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative flex-1 min-w-[220px] max-w-md group">
      <svg
        className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-violet-500 group-hover:text-violet-400 transition-colors duration-200"
        fill="none" stroke="currentColor" viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="text"
        placeholder="Search by name or email..."
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full pl-10 pr-9 py-2.5 border border-slate-200 rounded-xl text-sm bg-white shadow-sm
          hover:border-violet-300 hover:shadow-md
          focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent focus:shadow-lg focus:shadow-violet-100
          active:ring-2 active:ring-violet-600
          text-slate-700 placeholder-slate-400 transition-all duration-200"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400
            hover:text-rose-500 hover:scale-125 hover:rotate-90
            active:scale-75 active:text-rose-700
            transition-all duration-200"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
