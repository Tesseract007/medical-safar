import { auth } from "@/auth";
import { createHmac } from "crypto";
import { NextResponse } from "next/server";

/**
 * GET /api/auth/token
 *
 * Server-side only — `AUTH_SECRET` never reaches the browser.
 * Returns a short-lived HMAC-signed bearer token that the
 * client can include in Authorization headers for backend API calls.
 *
 * Token format: base64url(JSON payload) + "." + HMAC-SHA256 signature
 * Expiry: 15 minutes (backend will reject expired tokens)
 */
export async function GET() {
  const session = await auth();

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
  }

  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "Server misconfiguration" }, { status: 500 });
  }

  const payload = {
    email: session.user.email,
    tier: session.user.tier ?? "Free",
    role: session.user.role ?? "student",
    // 15-minute expiry window
    exp: Math.floor(Date.now() / 1000) + 60 * 15,
  };

  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = createHmac("sha256", secret).update(payloadB64).digest("base64url");
  const token = `${payloadB64}.${sig}`;

  return NextResponse.json({ token });
}
