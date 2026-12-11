export default function DashboardLoading() {
  return (
    <div
      className="flex flex-col gap-6 animate-pulse"
      role="status"
      aria-live="polite"
      aria-label="Loading dashboard view"
    >
      <div className="border-b border-border pb-6">
        <div className="h-3 w-24 rounded bg-elevated-2" />
        <div className="mt-3 h-8 w-56 rounded bg-elevated-2" />
        <div className="mt-2 h-4 w-72 rounded bg-elevated-2" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 border border-border bg-elevated" />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="h-56 border border-border bg-elevated" />
        <div className="h-56 border border-border bg-elevated" />
      </div>
    </div>
  );
}
