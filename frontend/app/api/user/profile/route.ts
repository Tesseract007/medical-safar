import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function GET() {
  const session = await auth();

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const backendUrl = (process.env.BACKEND_URL ?? "").replace(/\/$/, "");
  if (!backendUrl) {
    return NextResponse.json({ error: "Backend is not configured." }, { status: 503 });
  }

  try {
    const res = await fetch(
      `${backendUrl}/api/users/profile?email=${encodeURIComponent(session.user.email)}`,
    );
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return NextResponse.json(
        { error: data?.error ?? "Failed to load profile." },
        { status: res.status },
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("[api/user/profile] backend request failed:", err);
    return NextResponse.json({ error: "Could not reach the backend." }, { status: 502 });
  }
}
