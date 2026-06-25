const mongoose = require("mongoose");

// Reconnect delay — 5 seconds between attempts
const RECONNECT_DELAY_MS = 5000;
let reconnectTimer = null;

function scheduleReconnect() {
  if (reconnectTimer) return; // already scheduled
  reconnectTimer = setTimeout(async () => {
    reconnectTimer = null;
    console.log("[MongoDB] Attempting reconnect…");
    try {
      await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 8000,
        socketTimeoutMS:          30000,
        connectTimeoutMS:         10000,
      });
    } catch (err) {
      console.error("[MongoDB] Reconnect failed:", err.message);
      scheduleReconnect(); // keep retrying
    }
  }, RECONNECT_DELAY_MS);
}

// ── Connection event listeners ────────────────────────────────────────────────
// Registered once at module load, before the first connect call, so they fire
// for both the initial connection and every subsequent reconnect attempt.

mongoose.connection.on("connected", () => {
  console.log("[MongoDB] Connected.");
  if (reconnectTimer) {
    clearTimeout(reconnectTimer);
    reconnectTimer = null;
  }
});

mongoose.connection.on("disconnected", () => {
  console.warn("[MongoDB] Disconnected — scheduling reconnect…");
  scheduleReconnect();
});

mongoose.connection.on("error", (err) => {
  console.error("[MongoDB] Connection error:", err.message);
  // Do NOT call process.exit — let the reconnect loop handle it
});

// ── Initial connection ────────────────────────────────────────────────────────

const connectDB = async () => {
  if (!process.env.MONGO_URI) {
    console.error("[MongoDB] MONGO_URI environment variable is not set.");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 8000,  // fail fast on first attempt
      socketTimeoutMS:          30000,
      connectTimeoutMS:         10000,
    });
  } catch (err) {
    console.error("[MongoDB] Initial connection failed:", err.message);
    // Don't crash — Render may wake the instance before Atlas is ready.
    // Schedule a reconnect instead.
    scheduleReconnect();
  }
};

module.exports = connectDB;
