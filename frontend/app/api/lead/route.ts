import { NextRequest, NextResponse } from "next/server";

interface LeadPayload {
  name: string;
  phone: string;
  email?: string;
  course?: string;
}

function formatTelegramMessage(payload: LeadPayload, timestamp: string): string {
  return (
    `🚨 *NEW LEAD RECEIVED* 🚨\n` +
    `• Name: ${payload.name}\n` +
    `• Phone: ${payload.phone}\n` +
    `• Email: ${payload.email || "N/A"}\n` +
    `• Course: ${payload.course || "Not specified"}\n` +
    `• Time: ${timestamp}`
  );
}

async function dispatchToTelegram(telegramMessage: string): Promise<void> {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.warn(
      "[lead] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set — Telegram dispatch skipped.\n" +
        telegramMessage
    );
    return;
  }

  const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: telegramMessage,
      parse_mode: "Markdown",
    }),
  });

  if (!res.ok) {
    const errBody = await res.text().catch(() => "");
    throw new Error(`Telegram dispatch failed: ${res.status} ${errBody}`);
  }
}

export async function POST(req: NextRequest) {
  let body: LeadPayload;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const phone = (body.phone || "").trim();
  const email = (body.email || "").trim();
  const course = (body.course || "").trim();

  if (!name || !phone) {
    return NextResponse.json(
      { success: false, error: "name and phone are required." },
      { status: 400 }
    );
  }

  const timestamp = new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  const telegramMessage = formatTelegramMessage({ name, phone, email, course }, timestamp);

  try {
    await dispatchToTelegram(telegramMessage);
  } catch (err) {
    console.error("[lead] dispatch error:", err);
    return NextResponse.json(
      { success: false, error: "Lead saved but Telegram notification failed." },
      { status: 502 }
    );
  }

  return NextResponse.json({ success: true });
}
