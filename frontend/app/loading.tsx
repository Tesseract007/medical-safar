export default function GlobalLoading() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-6 px-4">
      {/* Brand shimmer */}
      <div className="h-8 w-48 rounded-lg bg-slate-800 animate-pulse" />

      {/* Content block shimmers */}
      <div className="w-full max-w-5xl space-y-4">
        <div className="h-12 w-2/3 rounded-2xl bg-slate-800 animate-pulse" />
        <div className="h-4 w-1/2 rounded-lg bg-slate-800/60 animate-pulse" />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="h-32 rounded-2xl bg-slate-800 animate-pulse"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
