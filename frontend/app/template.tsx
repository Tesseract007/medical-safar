"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * app/template.tsx runs on every route navigation (unlike layout.tsx which
 * persists). We use it to:
 *
 * 1. Set history.scrollRestoration = "manual" globally — disabling the
 *    browser's built-in scroll restoration that causes the observed jank
 *    (browser tries to "helpfully" restore a non-zero position from bfcache,
 *    but the async content makes the restored position wrong).
 *
 * 2. Scroll to the absolute top on every fresh navigation so each page loads
 *    with the hero in view. Dashboard-internal scrolling (e.g. scroll-to-
 *    results) is handled by the page itself.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Claim ownership of scroll restoration — browser will not auto-restore
    if (typeof window !== "undefined" && "scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
  }, []); // once on mount

  useEffect(() => {
    // Instant scroll to top on every route change — no smooth behaviour here
    // so there is zero visual jump between pages
    window.scrollTo(0, 0);
  }, [pathname]);

  return <>{children}</>;
}
