"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useSession, signIn, signOut } from "next-auth/react";
import {
  Menu,
  X,
  Calculator,
  Building2,
  Info,
  MapPin,
  LogOut,
  UserRound,
  Pencil,
  User,
  Mail,
  Phone,
  Loader2,
  ArrowLeft,
} from "lucide-react";
import PremiumThemeToggle from "@/components/landing/PremiumThemeToggle";
import Logo from "@/components/Logo";

// ---------------------------------------------------------------------------
// Menu data
// ---------------------------------------------------------------------------

const NAV_LINKS = [
  { href: "/dashboard", label: "NEET Rank Calculator", icon: Calculator },
  { href: "#colleges",  label: "College Explorer",     icon: Building2 },
  { href: "#about",     label: "About",                icon: Info },
  { href: "#contact",   label: "Location",             icon: MapPin },
];

// ---------------------------------------------------------------------------
// Header — top bar + vertically expanding glass menu panel
// ---------------------------------------------------------------------------

interface ProfileData {
  name: string;
  email: string;
  contact: string;
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session, status, update: updateSession } = useSession();
  const pathname = usePathname();

  // Editable profile snapshot — seeded once from the NextAuth session (falls
  // back to placeholders), then owned locally so edits persist across
  // summary/edit view swaps without waiting on a backend.
  const [profileData, setProfileData] = useState<ProfileData>({
    name: "",
    email: "",
    contact: "",
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [draft, setDraft] = useState<ProfileData>(profileData);
  const [savedNotice, setSavedNotice] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Seed profileData from the session exactly once per distinct signed-in
  // user — computed during render (React's "adjust state on prop change"
  // pattern, using state rather than a ref) so it never fires an extra
  // effect cycle.
  const [syncedEmail, setSyncedEmail] = useState<string | null>(null);
  if (status === "authenticated" && session?.user && syncedEmail !== (session.user.email ?? "")) {
    setSyncedEmail(session.user.email ?? "");
    setProfileData({
      name: session.user.name ?? "Aspirant",
      email: session.user.email ?? "you@example.com",
      contact: session.user.phoneNumber ?? "",
    });
  }

  useEffect(() => {
    if (status !== "authenticated" || !session?.user?.email) return;
    let cancelled = false;

    (async () => {
      try {
        const res = await fetch("/api/user/profile");
        if (!res.ok || cancelled) return;
        const user = await res.json();
        if (cancelled) return;
        setProfileData((prev) => ({
          ...prev,
          name: user.name || prev.name,
          email: session.user?.email ?? prev.email,
          contact: typeof user.phoneNumber === "string" ? user.phoneNumber : prev.contact,
        }));
      } catch {
        // Session seed remains the fallback.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [status, session?.user?.email]);

  const headerRef = useRef<HTMLElement>(null);

  const close = () => {
    setIsOpen(false);
    // Reset edit state so the next time the menu opens it starts on the
    // summary view — safe to do immediately since the panel is collapsing
    // via height animation regardless of which inner view was showing.
    setIsEditingProfile(false);
    setSaveError(null);
  };

  function startEditingProfile() {
    setDraft(profileData);
    setIsEditingProfile(true);
  }

  function cancelEditingProfile() {
    setIsEditingProfile(false);
    setSaveError(null);
  }

  async function saveProfile() {
    if (isSaving) return;
    setIsSaving(true);
    setSaveError(null);

    try {
      const res = await fetch("/api/user/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: draft.name, contact: draft.contact }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error ?? "Failed to update profile.");
      }

      setProfileData(draft);
      // Refresh the global NextAuth session so the new name propagates
      // anywhere else session.user is read from.
      await updateSession?.({ name: draft.name, phoneNumber: draft.contact });

      setIsEditingProfile(false);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2500);
    } catch (err: unknown) {
      setSaveError(err instanceof Error ? err.message : "Failed to update profile.");
    } finally {
      setIsSaving(false);
    }
  }

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // ── Click outside — closes the expanded menu ────────────────────────────
  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        close();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 w-full z-50 backdrop-blur-2xl transition-colors duration-300"
        style={{
          background:   "color-mix(in srgb, var(--background) 82%, transparent)",
          borderBottom: "1px solid color-mix(in srgb, var(--border) 100%, transparent)",
          boxShadow:    "0 1px 0 0 color-mix(in srgb, var(--accent-emerald) 8%, transparent), 0 4px 20px -4px color-mix(in srgb, var(--background) 60%, transparent)",
          willChange:   "transform",
          transform:    "translateZ(0)",
        }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            {/* Back button — only shown when navigated away from the homepage */}
            {pathname !== "/" && (
              <Link
                href="/"
                aria-label="Back to home"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 hover:bg-white/10 hover:scale-105 active:scale-95 transition-all"
              >
                <ArrowLeft className="h-4 w-4" />
              </Link>
            )}

            {/* Hamburger trigger — swaps to X when the panel is expanded */}
            <button
              type="button"
              onClick={() => setIsOpen((o) => !o)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 transition-all duration-200 hover:bg-black/[0.05] dark:hover:bg-white/10 hover:scale-105 active:scale-95"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="h-5 w-5" strokeWidth={2} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="h-5 w-5" strokeWidth={2} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Logo — light version for dark bg, dark version for light bg */}
            <Link href="/" className="flex-shrink-0" onClick={close} aria-label="Medical Safar home">
              <Logo />
            </Link>
          </div>

          <nav className="hidden sm:flex items-center gap-7 text-sm text-slate-500 dark:text-slate-400">
            <a href="#how-it-works" className="hover:text-emerald-600 dark:hover:text-white transition-colors">How it works</a>
            <a href="#platform"     className="hover:text-emerald-600 dark:hover:text-white transition-colors">Features</a>
            <a href="#faq"          className="hover:text-emerald-600 dark:hover:text-white transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-3">
            {/* Premium theme toggle */}
            <PremiumThemeToggle />

            {status === "authenticated" ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl border border-black/[0.09] dark:border-white/10 bg-black/[0.04] dark:bg-white/5 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 backdrop-blur-sm transition-all hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-black/[0.09] dark:border-white/10 bg-black/[0.04] dark:bg-white/5 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-200 backdrop-blur-sm transition-all hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400"
              >
                Sign in
              </Link>
            )}

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 text-sm font-medium transition-all hover:scale-105 active:scale-95"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* ── Expanding menu panel — the header itself grows downward ── */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="expand-panel"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="overflow-hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border-b border-white/20 dark:border-white/10"
            >
              <div className="mx-auto max-w-6xl p-6">
                <AnimatePresence mode="wait">
                  {!isEditingProfile ? (
                    <motion.div
                      key="summary"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -12 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-col gap-4"
                    >
                      {/* ── Profile section ── */}
                      {status === "authenticated" && session?.user ? (
                        <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-4 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-3">
                            {session.user.image ? (
                              <Image
                                src={session.user.image}
                                alt={profileData.name || "User"}
                                referrerPolicy="no-referrer"
                                width={44}
                                height={44}
                                className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-emerald-500/30"
                              />
                            ) : (
                              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                                <UserRound className="h-5 w-5" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{profileData.name || "Aspirant"}</p>
                              <p className="truncate text-xs text-slate-500 dark:text-slate-400">{profileData.email}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={startEditingProfile}
                            className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 px-4 text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit Profile
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            close();
                            signIn("google", { callbackUrl: "/" });
                          }}
                          className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 text-sm font-bold text-slate-950 transition-all hover:bg-emerald-400"
                        >
                          <UserRound className="h-4 w-4" />
                          Sign in to your account
                        </button>
                      )}

                      {/* ── Nav list ── */}
                      <div className="flex flex-col gap-1">
                        {NAV_LINKS.map(({ href, label, icon: Icon }) => (
                          <Link
                            key={label}
                            href={href}
                            onClick={close}
                            className="flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors hover:bg-black/[0.04] dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
                          >
                            <Icon className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" strokeWidth={1.8} />
                            {label}
                          </Link>
                        ))}

                        {status === "authenticated" && (
                          <button
                            type="button"
                            onClick={() => {
                              close();
                              signOut({ callbackUrl: "/" });
                            }}
                            className="flex min-h-[44px] items-center gap-3 rounded-xl border-t border-slate-200 dark:border-white/10 px-3 pt-4 mt-2 text-sm font-medium text-rose-600 dark:text-rose-400 transition-colors hover:bg-rose-500/10"
                          >
                            <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.8} />
                            Logout
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="edit"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 12 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="mx-auto mt-8 w-full max-w-4xl">
                        <h3 className="mb-6 text-sm font-semibold text-slate-900 dark:text-white">Edit Profile</h3>
                        <div className="flex flex-col gap-8 md:flex-row md:gap-12">
                          <div className="flex shrink-0 flex-col items-center md:items-start">
                            {session?.user?.image ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={session.user.image}
                                alt={profileData.name || "User"}
                                referrerPolicy="no-referrer"
                                className="h-24 w-24 rounded-full object-cover ring-2 ring-emerald-500/30 md:h-32 md:w-32"
                              />
                            ) : (
                              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 ring-2 ring-emerald-500/30 dark:text-emerald-400 md:h-32 md:w-32">
                                <UserRound className="h-10 w-10 md:h-12 md:w-12" />
                              </div>
                            )}
                          </div>

                          <div className="w-full flex-1 space-y-4">
                            <div className="relative">
                              <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                              <input
                                type="text"
                                value={draft.name}
                                onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
                                placeholder="Full name"
                                className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500"
                              />
                            </div>

                            <div className="relative">
                              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                              <input
                                type="email"
                                value={draft.email}
                                onChange={(e) => setDraft((d) => ({ ...d, email: e.target.value }))}
                                placeholder="you@example.com"
                                className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500"
                              />
                            </div>

                            <div className="relative">
                              <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
                              <input
                                type="tel"
                                value={draft.contact}
                                onChange={(e) => setDraft((d) => ({ ...d, contact: e.target.value }))}
                                placeholder="+91 XXXXX XXXXX"
                                className="w-full rounded-xl border border-white/10 bg-white/5 py-2 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500/50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-500"
                              />
                            </div>

                            {saveError && (
                              <p className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-3 py-2 text-xs text-rose-500 dark:text-rose-400">
                                {saveError}
                              </p>
                            )}

                            <div className="flex justify-end gap-3 pt-2">
                              <button
                                type="button"
                                onClick={cancelEditingProfile}
                                disabled={isSaving}
                                className="flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-transparent px-5 text-sm font-semibold text-slate-600 transition-colors hover:bg-black/[0.04] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={saveProfile}
                                disabled={isSaving}
                                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 text-sm font-bold text-slate-950 transition-all hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
                              >
                                {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Changes"}
                              </button>
                            </div>

                            {savedNotice && (
                              <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-right text-xs font-medium text-emerald-600 dark:text-emerald-400"
                              >
                                Profile updated!
                              </motion.p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Layout spacer — exactly matches the fixed header's collapsed height
          (h-16 = 64px) so the hero content starts below the header, not behind it. */}
      <div className="h-16 shrink-0" aria-hidden="true" />
    </>
  );
}
