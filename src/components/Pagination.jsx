import { PAGE_SIZE_OPTIONS } from '../utils/constants';

export default function Pagination({ currentPage, totalPages, pageSize, totalItems, onPageChange, onPageSizeChange }) {
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  const getPageNumbers = () => {
    const pages = [];
    const delta = 1;
    for (let i = Math.max(1, currentPage - delta); i <= Math.min(totalPages, currentPage + delta); i++) {
      pages.push(i);
    }
    if (pages[0] > 1) {
      if (pages[0] > 2) pages.unshift('...');
      pages.unshift(1);
    }
    if (pages[pages.length - 1] < totalPages) {
      if (pages[pages.length - 1] < totalPages - 1) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  const NavBtn = ({ onClick, disabled, title, children }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-500
        hover:bg-violet-100 hover:text-violet-700 hover:scale-110 hover:shadow-sm
        active:bg-violet-200 active:scale-90 active:text-violet-800
        disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:bg-transparent disabled:hover:shadow-none
        transition-all duration-150"
    >
      {children}
    </button>
  );

  return (
    <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl px-5 py-3.5 shadow-sm">
      <div className="flex items-center gap-3 text-sm text-slate-500">
        <span className="font-medium">Rows per page:</span>
        <select
          value={pageSize}
          onChange={e => onPageSizeChange(Number(e.target.value))}
          className="border border-slate-200 rounded-lg px-2.5 py-1 text-sm text-slate-700 bg-white cursor-pointer
            hover:border-violet-400 hover:shadow-sm hover:text-violet-700
            focus:outline-none focus:ring-2 focus:ring-violet-500
            active:border-violet-600
            transition-all duration-150"
        >
          {PAGE_SIZE_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <span className="text-slate-300">|</span>
        <span>
          <span className="font-semibold text-slate-700">{startItem}–{endItem}</span>
          <span className="text-slate-400"> of </span>
          <span className="font-semibold text-slate-700">{totalItems}</span>
        </span>
      </div>

      <div className="flex items-center gap-1">
        <NavBtn onClick={() => onPageChange(1)} disabled={currentPage === 1} title="First page">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
        </NavBtn>
        <NavBtn onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} title="Previous page">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </NavBtn>

        {getPageNumbers().map((page, i) =>
          page === '...' ? (
            <span key={`dots-${i}`} className="w-8 h-8 flex items-center justify-center text-sm text-slate-400">…</span>
          ) : (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-semibold transition-all duration-150
                hover:scale-110 hover:shadow-md
                active:scale-90
                ${currentPage === page
                  ? 'bg-violet-600 text-white shadow-sm shadow-violet-300 scale-105 hover:bg-violet-500 hover:shadow-violet-300 active:bg-violet-800'
                  : 'text-slate-600 hover:bg-violet-100 hover:text-violet-700 active:bg-violet-200 active:text-violet-900'
                }`}
            >
              {page}
            </button>
          )
        )}

        <NavBtn onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} title="Next page">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </NavBtn>
        <NavBtn onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages} title="Last page">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
          </svg>
        </NavBtn>
      </div>
    </div>
  );
}
