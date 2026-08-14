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
      phoneNumber?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    tier?: "Free" | "White Coat";
    role?: "student" | "admin";
    phoneNumber?: string;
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
    async jwt({ token, account, trigger, session }: any) {
  if (trigger === "update" && session) {
    if (typeof session.name === "string") token.name = session.name;
    if (typeof session.phoneNumber === "string") token.phoneNumber = session.phoneNumber;
    return token;
  }

  if (account) {
    (token as any).accessToken = (account as any).access_token;
  }

  if (token.tier && token.role && typeof token.phoneNumber === "string") {
    return token;
  }

  if (token.email) {
    try {
            const backendUrl = process.env.BACKEND_URL;
            if (!backendUrl) {
              token.tier = token.tier ?? "Free";
              token.role = token.role ?? "student";
              token.phoneNumber = token.phoneNumber ?? "";
              return token;
            }
            const res = await fetch(
              `${backendUrl}/api/users/profile?email=${encodeURIComponent(token.email)}`
            );
      if (res.ok) {
        const user = await res.json();
        token.tier = user.tier === "White Coat" ? "White Coat" : "Free";
        token.role = user.role === "admin" ? "admin" : "student";
        token.phoneNumber = typeof user.phoneNumber === "string" ? user.phoneNumber : "";
      } else {
        token.tier = token.tier ?? "Free";
        token.role = token.role ?? "student";
        token.phoneNumber = token.phoneNumber ?? "";
      }
    } catch {
      token.tier = token.tier ?? "Free";
      token.role = token.role ?? "student";
      token.phoneNumber = token.phoneNumber ?? "";
    }
  }
  return token;
},

    async session({ session, token }: { session: Session; token: JWT }) {
      if (session.user) {
        session.user.tier = token.tier ?? "Free";
        session.user.role = token.role ?? "student";
        session.user.phoneNumber = token.phoneNumber ?? "";
      }
      return session;
    },
  },
});
