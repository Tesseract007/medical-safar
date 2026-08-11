"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGoogleLogin() {
    setLoading(true);
    setError(null);
    try {
      await signIn("google", { callbackUrl: "/dashboard" });
    } catch {
      setError("Sign-in failed. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="mb-10 text-center">
          <Link href="/" className="inline-block mb-5">
            <Image
              src="/assets/medicalsafar-logo-light.svg"
              alt="Medical Safar"
              width={189}
              height={36}
              className="h-9 w-auto mx-auto"
            />
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-50">
            Welcome back
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Sign in to access your college predictions and counseling tools.
          </p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-slate-700 bg-slate-900/60 backdrop-blur-xl p-8">
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-700 bg-slate-800/60 px-5 py-3 text-sm font-medium text-slate-200 transition-all hover:bg-slate-700 hover:border-emerald-500/40 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {/* Google G mark */}
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z" fill="#34A853"/>
              <path d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            {loading ? "Redirecting…" : "Continue with Google"}
          </button>

          {error && (
            <p className="mt-4 text-center text-xs text-rose-400">{error}</p>
          )}

          <p className="mt-6 text-center text-xs text-slate-500">
            By continuing, you agree to our{" "}
            <span className="text-slate-400">Terms of Service</span>
            {" "}and{" "}
            <span className="text-slate-400">Privacy Policy</span>.
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          New to the platform?{" "}
          <span className="font-medium text-emerald-500">
            Creating an account is free — just sign in with Google above.
          </span>
        </p>
      </div>
    </div>
  );
}
