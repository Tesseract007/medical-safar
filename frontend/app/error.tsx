"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to an error tracking service in production
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-sm text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-rose-500/20 bg-rose-500/10">
          <AlertTriangle className="h-7 w-7 text-rose-400" strokeWidth={1.5} />
        </div>

        <h1 className="text-xl font-bold text-slate-50 mb-2">Something went wrong</h1>
        <p className="text-sm text-slate-400 mb-8 leading-relaxed">
          An unexpected error occurred. Our team has been notified.
          {error.digest && (
            <span className="block mt-2 font-mono text-xs text-slate-600">
              ref: {error.digest}
            </span>
          )}
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={reset}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white transition-all hover:bg-emerald-500 hover:-translate-y-0.5"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-700 px-6 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}
