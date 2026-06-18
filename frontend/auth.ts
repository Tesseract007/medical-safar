import NextAuth from "next-auth";
import type { Session } from "next-auth";
import type { JWT } from "next-auth/jwt";
import Google from "next-auth/providers/google";

declare module "next-auth" {
  interface Session {
    user: {
      name?: string | null;
      email?: string | null;
      image?: string | null;
      tier?: "Free" | "White Coat";
      role?: "student" | "admin";
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    tier?: "Free" | "White Coat";
    role?: "student" | "admin";
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: {
    signIn: "/login",
  },
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
  ],
  callbacks: {
    // Called by the middleware for every request matching the matcher.
    // Returning false/null redirects unauthenticated users to pages.signIn.
    authorized({ auth }: { auth: { user?: unknown } | null }) {
      return !!auth?.user;
    },
    async jwt({ token, account }: any) {
  // 1. If we already have the tier and role in the token, do nothing
  if (token.tier && token.role) {
    return token;
  }

  // 2. If an account is present, save the access token
  if (account) {
    (token as any).accessToken = (account as any).access_token;
  }

  // 3. Only fetch from backend if tier/role are missing
  if (token.email) {
    try {
            const backendUrl = process.env.BACKEND_URL;
            if (!backendUrl) {
              token.tier = "Free";
              token.role = "student";
              return token;
            }
            const res = await fetch(
              `${backendUrl}/api/users/profile?email=${encodeURIComponent(token.email)}`
            );
      if (res.ok) {
        const user = await res.json();
        token.tier = user.tier === "White Coat" ? "White Coat" : "Free";
        token.role = user.role === "admin" ? "admin" : "student";
      } else {
        token.tier = "Free";
        token.role = "student";
      }
    } catch {
      token.tier = "Free";
      token.role = "student";
    }
  }
  return token;
},

    async session({ session, token }: { session: Session; token: JWT }) {
      if (session.user) {
        session.user.tier = token.tier ?? "Free";
        session.user.role = token.role ?? "student";
      }
      return session;
    },
  },
});
