import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";

interface UpdatePayload {
  name?: string;
  contact?: string;
}

async function handleUpdate(req: NextRequest) {
  const session = await auth();

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  let body: UpdatePayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const contact = (body.contact ?? "").trim();

  const backendUrl = (process.env.BACKEND_URL ?? "").replace(/\/$/, "");
  if (!backendUrl) {
    return NextResponse.json({ error: "Backend is not configured." }, { status: 503 });
  }

  try {
    // Existing MongoDB-backed profile store (backend/models/User.js), the
    // same one NextAuth's jwt callback reads from for tier/role.
    const res = await fetch(`${backendUrl}/api/users/profile`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: session.user.email,
        name: name || undefined,
        phoneNumber: contact || undefined,
      }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      return NextResponse.json(
        { error: data?.error ?? "Failed to update profile." },
        { status: res.status }
      );
    }

    return NextResponse.json({ success: true, user: data });
  } catch (err) {
    console.error("[api/user/update] backend request failed:", err);
    return NextResponse.json({ error: "Could not reach the backend." }, { status: 502 });
  }
}

export async function POST(req: NextRequest) {
  return handleUpdate(req);
}

export async function PATCH(req: NextRequest) {
  return handleUpdate(req);
}
