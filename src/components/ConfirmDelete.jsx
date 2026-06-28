export default function ConfirmDelete({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
        <div className="bg-gradient-to-br from-rose-50 to-pink-50 px-6 pt-8 pb-6 flex flex-col items-center">
          <div className="bg-rose-100 rounded-2xl p-4 mb-4
            hover:bg-rose-200 hover:scale-110 hover:shadow-lg hover:shadow-rose-200
            active:scale-95 active:bg-rose-300
            transition-all duration-200 cursor-default">
            <svg className="w-8 h-8 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-slate-800 text-center">Delete User?</h2>
          <p className="text-sm text-slate-500 text-center mt-2 leading-relaxed">
            This action is permanent and cannot be undone. The user will be removed from the system.
          </p>
        </div>
        <div className="flex gap-3 px-6 py-4 bg-slate-50 border-t border-slate-100">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600
              hover:bg-white hover:border-slate-400 hover:text-slate-800 hover:shadow-md hover:-translate-y-0.5
              active:bg-slate-100 active:scale-95 active:translate-y-0 active:shadow-none
              transition-all duration-150"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2.5 bg-rose-600 text-white rounded-xl text-sm font-semibold
              shadow-sm shadow-rose-200
              hover:bg-rose-500 hover:shadow-xl hover:shadow-rose-300 hover:-translate-y-1 hover:scale-105
              active:bg-rose-800 active:scale-95 active:translate-y-0 active:shadow-none
              transition-all duration-150"
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
}
