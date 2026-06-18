export { auth as middleware } from "@/auth";

export const config = {
  matcher: [
    /*
     * Protect /dashboard and /admin and all their sub-paths.
     * Unauthenticated visitors are redirected to /login by NextAuth's
     * built-in unauthorised handler (pages.signIn defaults to /login).
     *
     * Explicitly skip:
     *  - Next.js internals (_next/*)
     *  - Static public files (favicon, images, svgs…)
     *  - The auth callback routes (/api/auth/*)
     *  - The landing page (/)
     *  - The login page (/login)
     */
    "/dashboard/:path*",
    "/admin/:path*",
  ],
};
