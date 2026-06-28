export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center py-32 gap-4">
      <div className="relative w-12 h-12">
        <div className="w-12 h-12 border-4 border-violet-100 border-t-violet-600 rounded-full animate-spin" />
      </div>
      <p className="text-sm font-medium text-slate-500">Loading users...</p>
    </div>
  );
}
