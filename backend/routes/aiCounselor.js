const express = require("express");
const { OpenAI } = require("openai");
const { Pinecone } = require("@pinecone-database/pinecone");
const User = require("../models/User");

const router = express.Router();

// ---------------------------------------------------------------------------
// Clients — initialised lazily so the server still starts without API keys
// ---------------------------------------------------------------------------

let openai = null;
let pineconeIndex = null;

function getOpenAI() {
  if (!openai) {
    if (!process.env.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY is not set.");
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return openai;
}

async function getPineconeIndex() {
  if (!pineconeIndex) {
    if (!process.env.PINECONE_API_KEY) throw new Error("PINECONE_API_KEY is not set.");
    const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
    pineconeIndex = pc.index("medical-safar-rules");
  }
  return pineconeIndex;
}

// ---------------------------------------------------------------------------
// POST /api/ai/chat
// Body: { email, userQuery, messageHistory }
// Streams the AI counselor response back via Server-Sent Events.
// ---------------------------------------------------------------------------

router.post("/chat", async (req, res) => {
  const { email, userQuery, messageHistory = [] } = req.body;

  if (!email || !userQuery) {
    return res.status(400).json({ error: "email and userQuery are required." });
  }

  // ── Server-side White Coat tier guard ─────────────────────────────────────
  // req.user is set by verifyBearerToken middleware. We cross-check the tier
  // from the verified token (not from the client-supplied email body).
  const verifiedTier = req.user?.tier;
  if (verifiedTier !== "White Coat") {
    return res.status(403).json({
      error: "AI Counselor is a White Coat exclusive feature. Please upgrade to access it.",
    });
  }

  // Guard: verified email must match the requested email to prevent spoofing
  if (req.user?.email?.toLowerCase() !== email.toLowerCase()) {
    return res.status(403).json({ error: "Token email does not match request email." });
  }

  // ── Set SSE headers ───────────────────────────────────────────────────────
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders();

  const send = (data) => res.write(`data: ${JSON.stringify(data)}\n\n`);

  // Master try/catch wraps everything after headers are flushed so Express's
  // default error handler (which can't send a 500 once headers are sent) is
  // never reached. All errors are surfaced as SSE error events instead.
  try {
    const ai = getOpenAI();

    // ── 1. Fetch user profile ────────────────────────────────────────────
    const userProfile = await User.findOne({
      email: email.toLowerCase().trim(),
    }).lean();

    if (!userProfile) {
      send({ type: "error", message: "User profile not found. Please complete onboarding first." });
      return res.end();
    }

    const neetScore = userProfile.latestNeetScore ?? "unknown";
    const predictedRank = userProfile.predictedRank ?? "unknown";
    const category = userProfile.category ?? "General";
    const homeState = userProfile.homeState ?? "unknown";

    // ── 2. Embed the user query ──────────────────────────────────────────
    const embeddingRes = await ai.embeddings.create({
      model: "text-embedding-3-small",
      input: userQuery,
    });
    // Extract the vector immediately and dereference the full response object
    // so V8 can GC the large OpenAI response payload right away.
    const queryVector = embeddingRes.data[0].embedding.slice();
    // embeddingRes is now unreachable — eligible for GC

    // ── 3. Retrieve top-3 context chunks from Pinecone ───────────────────
    let contextChunks = "";
    try {
      const index = await getPineconeIndex();
      const queryResult = await index.query({
        vector: queryVector,
        topK: 3,
        includeMetadata: true,
      });

      // Build the string and immediately dereference the queryResult object.
      contextChunks = (queryResult.matches || [])
        .map((m, i) => `[Source ${i + 1}]: ${m.metadata?.text ?? ""}`)
        .join("\n\n");
      // queryResult (potentially large match array) is now unreachable — GC eligible
    } catch (pineconeErr) {
      // Pinecone is unavailable or timed out — reset the singleton so the next
      // request creates a fresh connection rather than reusing a stale one.
      pineconeIndex = null;
      console.warn("Pinecone unavailable, proceeding without RAG context:", pineconeErr.message);
      contextChunks = "(No counseling rules available in knowledge base yet.)";
    }

    // ── 4. Build the system prompt ────────────────────────────────────────
    const systemPrompt = [
      "You are the Medical Safar AI Counselor — a trusted, empathetic, and expert guide for NEET aspirants in India.",
      "Your role is to provide accurate, personalised NEET counseling advice based on official rules and the user's profile.",
      "Use ONLY the provided context to answer. Do NOT hallucinate college cutoffs, ranks, or policies.",
      "If the context does not contain the answer, say so honestly and suggest the student verify with the official MCC or state counseling authority.",
      "",
      `Student Profile:`,
      `- NEET Score: ${neetScore}`,
      `- Predicted All-India Rank: ${predictedRank}`,
      `- Category: ${category}`,
      `- Home State: ${homeState}`,
      "",
      "Official Counseling Context:",
      contextChunks,
    ].join("\n");

    // ── 5. Build message array ────────────────────────────────────────────
    const messages = [
      { role: "system", content: systemPrompt },
      // Inject prior conversation turns (max last 10 to stay within token budget)
      ...messageHistory.slice(-10).map((m) => ({
        role: m.role,
        content: m.content,
      })),
      { role: "user", content: userQuery },
    ];

    // ── 6. Stream from OpenAI ─────────────────────────────────────────────
    const stream = await ai.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      stream: true,
      temperature: 0.3, // Low temperature for factual counseling advice
      max_tokens: 1024,
    });

    for await (const chunk of stream) {
      const delta = chunk.choices[0]?.delta?.content;
      if (delta) {
        send({ type: "delta", content: delta });
      }
    }

    // Signal stream completion
    send({ type: "done" });
    res.end();
    // messages array (holds full systemPrompt + conversation history) is now
    // out of scope — V8 will GC it immediately after this function returns.
  } catch (err) {
    console.error("AI Counselor error:", err);
    send({ type: "error", message: err.message || "AI service error. Please try again." });
    res.end();
  }
});

module.exports = router;
