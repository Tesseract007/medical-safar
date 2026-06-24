export default function DashboardLoading() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      {/* Navbar shimmer */}
      <div className="sticky top-0 z-20 h-16 border-b border-slate-200 dark:border-slate-800 bg-[var(--background)]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 md:px-8">
          <div className="h-8 w-40 rounded-lg bg-slate-800 animate-pulse" />
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-slate-800 animate-pulse" />
            <div className="hidden sm:block h-6 w-20 rounded-lg bg-slate-800 animate-pulse" />
          </div>
        </div>
      </div>

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 md:px-8 py-12 space-y-6">
        {/* Page title */}
        <div className="space-y-2">
          <div className="h-9 w-56 rounded-xl bg-slate-800 animate-pulse" />
          <div className="h-4 w-96 max-w-full rounded-lg bg-slate-800/60 animate-pulse" />
        </div>

        {/* Input card shimmer */}
        <div className="h-[88px] rounded-2xl bg-slate-800/50 border border-slate-800 animate-pulse" />

        {/* Hero rank card shimmer */}
        <div className="h-44 rounded-2xl bg-slate-800/50 border border-slate-800 animate-pulse" />

        {/* Stat grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="h-24 rounded-2xl bg-slate-800/50 border border-slate-800 animate-pulse"
              style={{ animationDelay: `${i * 0.08}s` }}
            />
          ))}
        </div>

        {/* College table shimmer */}
        <div className="rounded-2xl border border-slate-800 overflow-hidden bg-slate-900/50">
          {/* Table header */}
          <div className="h-10 bg-slate-800/50 border-b border-slate-800 animate-pulse" />
          {/* Rows */}
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-4 py-4 border-b border-slate-800 last:border-0 animate-pulse"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="h-4 w-4 rounded bg-slate-800" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-2/3 rounded bg-slate-800" />
                <div className="h-2.5 w-1/3 rounded bg-slate-800/60" />
              </div>
              <div className="h-3 w-20 rounded bg-slate-800" />
              <div className="h-5 w-14 rounded-full bg-slate-800" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
