const express = require("express");
const crypto = require("crypto");
const Lead = require("../models/Lead");

const router = express.Router();

// ── In-memory OTP store ──────────────────────────────────────────────────
// keyed by phone number → { otp, expiresAt, attempts }
// Sufficient for a single-instance deployment; swap for Redis if the
// backend is horizontally scaled behind a load balancer.
const otpStore = new Map();

const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const MAX_VERIFY_ATTEMPTS = 5;
const PHONE_REGEX = /^[6-9]\d{9}$/; // 10-digit Indian mobile number

function generateOtp() {
  return crypto.randomInt(1000, 9999).toString();
}

/**
 * Sends the OTP to the user's phone.
 * TODO: wire up a real SMS/WhatsApp Business API provider (e.g. MSG91,
 * Gupshup, Twilio) here. For now this logs the OTP server-side so the
 * flow is fully testable end-to-end without a paid gateway.
 */
async function deliverOtp(phone, otp) {
  console.log(`[OTP] ${phone} → ${otp} (valid ${OTP_TTL_MS / 1000}s)`);
}

// POST /api/leads/send-otp
// Body: { name, phone, consent }
router.post("/send-otp", async (req, res) => {
  const { name, phone, consent } = req.body;

  if (!name || typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ error: "Full name is required." });
  }
  if (!phone || !PHONE_REGEX.test(String(phone).trim())) {
    return res.status(400).json({ error: "A valid 10-digit phone number is required." });
  }
  if (!consent) {
    return res.status(400).json({ error: "Consent must be accepted before proceeding." });
  }

  const cleanPhone = String(phone).trim();
  const otp = generateOtp();

  otpStore.set(cleanPhone, {
    otp,
    expiresAt: Date.now() + OTP_TTL_MS,
    attempts: 0,
  });

  try {
    await deliverOtp(cleanPhone, otp);
  } catch (err) {
    console.error("OTP delivery failed:", err);
    return res.status(502).json({ error: "Could not send OTP. Please try again." });
  }

  res.json({
    success: true,
    expiresInSeconds: OTP_TTL_MS / 1000,
    // Only surface the OTP outside production so the flow can be tested
    // without a live SMS gateway configured.
    ...(process.env.NODE_ENV !== "production" ? { devOtp: otp } : {}),
  });
});

// POST /api/leads/verify-otp
// Body: { phone, otp }
router.post("/verify-otp", (req, res) => {
  const { phone, otp } = req.body;
  const cleanPhone = String(phone || "").trim();

  const entry = otpStore.get(cleanPhone);
  if (!entry) {
    return res.status(400).json({ error: "No active OTP request for this number. Please request a new OTP." });
  }
  if (Date.now() > entry.expiresAt) {
    otpStore.delete(cleanPhone);
    return res.status(400).json({ error: "OTP has expired. Please request a new one." });
  }
  if (entry.attempts >= MAX_VERIFY_ATTEMPTS) {
    otpStore.delete(cleanPhone);
    return res.status(429).json({ error: "Too many incorrect attempts. Please request a new OTP." });
  }

  if (String(otp).trim() !== entry.otp) {
    entry.attempts += 1;
    return res.status(400).json({ error: "Incorrect OTP. Please try again." });
  }

  otpStore.delete(cleanPhone);
  res.json({ success: true, verified: true });
});

// POST /api/leads
// Body: { name, phone, consent, source }
// Persists a verified lead. Call this only after /verify-otp has succeeded.
router.post("/", async (req, res) => {
  const { name, phone, consent, source } = req.body;

  if (!name || !phone || !consent) {
    return res.status(400).json({ error: "name, phone, and consent are required." });
  }

  try {
    const lead = await Lead.create({
      name: String(name).trim(),
      phone: String(phone).trim(),
      verified: true,
      consent: Boolean(consent),
      source: source || "Timed Popup Modal",
    });

    res.status(201).json({ success: true, leadId: lead._id });
  } catch (err) {
    console.error("Lead submission failed:", err);
    res.status(500).json({ error: "Server error saving lead." });
  }
});

module.exports = router;
