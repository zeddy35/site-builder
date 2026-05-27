export default function DashboardLoading() {
  return (
    <div>
      {/* Stats strip skeleton */}
      <div className="flex items-center gap-6 mb-8 p-4 bg-white border border-slate-200 rounded-2xl animate-pulse">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex-1">
            <div className="h-3 w-20 bg-slate-200 rounded mb-2" />
            <div className="h-5 w-10 bg-slate-100 rounded" />
          </div>
        ))}
      </div>

      {/* Header skeleton */}
      <div className="mb-8">
        <div className="h-7 w-20 bg-slate-200 rounded-lg animate-pulse" />
        <div className="h-4 w-52 bg-slate-100 rounded mt-2 animate-pulse" />
      </div>

      {/* Page cards skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl border border-slate-200 p-6 animate-pulse"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="h-5 w-28 bg-slate-200 rounded mb-2" />
                <div className="h-3 w-16 bg-slate-100 rounded" />
              </div>
              <div className="h-6 w-20 bg-slate-100 rounded-full" />
            </div>
            <div className="h-3 w-24 bg-slate-100 rounded mb-6" />
            <div className="h-10 w-full bg-slate-100 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
