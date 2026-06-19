import type { Metadata } from "next";

// This layout exists solely to provide metadata for the login page.
// The login page itself is a Client Component ("use client") and cannot
// export metadata directly — Next.js requires metadata to come from a
// Server Component, so we use a wrapping layout here.
export const metadata: Metadata = {
  title: "Login",
  description: "Sign in to Medical Safar with your Google account to access your personalised NEET rank predictions and college counseling dashboard.",
};

export default function LoginLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
