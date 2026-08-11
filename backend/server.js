// ── Process-level lifecycle guards ───────────────────────────────────────────
// Must be registered before any other module can throw. These prevent a single
// unexpected error from taking down the entire server on Render's free tier.

process.on("uncaughtException", (err) => {
  console.error("[FATAL] Uncaught exception — server will continue:", err.message, err.stack);
  // Do NOT call process.exit here; let the server stay up for other requests.
});

process.on("unhandledRejection", (reason) => {
  console.error("[FATAL] Unhandled promise rejection:", reason);
  // Same — log and continue rather than crashing.
});

const express = require("express");
const cors = require("cors");
const crypto = require("crypto");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const College = require("./models/College");
const Cutoff = require("./models/Cutoff");
const User = require("./models/User");
const Razorpay = require("razorpay");
const aiCounselorRouter = require("./routes/aiCounselor");
const leadsRouter = require("./routes/leads");
const { verifyBearerToken } = require("./middleware/authMiddleware");

dotenv.config();

connectDB();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "",
});

const app = express();

// ── CORS — allowlist only ─────────────────────────────────────────────────
const ALLOWED_ORIGINS = [
  "https://medicalsafar.com",
  "https://www.medicalsafar.com",
  "https://medical-safar.vercel.app",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  ...(process.env.ALLOWED_ORIGIN ? [process.env.ALLOWED_ORIGIN] : []),
];

app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server requests (no origin header) and allowlisted origins
      if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS: origin '${origin}' is not allowed.`));
      }
    },
    credentials: true,
  })
);

app.use(express.json());

// ── Protected route groups ────────────────────────────────────────────────
// All /api/user/*, /api/payment/*, and /api/ai/* require a valid bearer token.
app.use("/api/user", verifyBearerToken);
app.use("/api/payment", verifyBearerToken);
app.use("/api/ai", verifyBearerToken);

app.use("/api/ai", aiCounselorRouter);
// Public — anonymous landing-page visitors submit leads before signing in.
app.use("/api/leads", leadsRouter);

app.get("/", (req, res) => {
  res.json({ message: "NEET Platform API is running" });
});

// GET /api/colleges?rank=<number>
// Returns all cutoffs with closingRank >= (rank - 500), giving a 500-rank
// "reach" buffer for borderline colleges. Results are sorted ascending by
// closingRank (most competitive first) and capped at 50 documents.
app.get("/api/colleges", async (req, res) => {
  const rank = parseInt(req.query.rank, 10);

  if (isNaN(rank) || rank < 1) {
    return res.status(400).json({ error: "A valid numeric 'rank' query parameter is required." });
  }

  try {
    const cutoffs = await Cutoff.find({
      closingRank: { $gte: rank - 500 },
    })
      .populate({ path: "collegeId", model: "College" })
      .sort({ closingRank: 1 })
      .limit(50)
      .lean();

    res.json(cutoffs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error while fetching colleges." });
  }
});

// GET /api/users/profile?email=<email>
// Returns the user profile document. 404 if not found.
app.get("/api/users/profile", async (req, res) => {
  const email = (req.query.email || "").toLowerCase().trim();
  if (!email) {
    return res.status(400).json({ error: "email query parameter is required." });
  }
  try {
    const user = await User.findOne({ email }).lean();
    if (!user) return res.status(404).json({ error: "User not found." });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error fetching user profile." });
  }
});

// PUT /api/users/profile
// Upserts the user profile and marks isProfileComplete: true.
// Body: { email, name, homeState, category, targetBranch, phoneNumber }
app.put("/api/users/profile", async (req, res) => {
  const { email, name, homeState, category, targetBranch, phoneNumber } = req.body;

  if (!email) {
    return res.status(400).json({ error: "email is required." });
  }

  try {
    const user = await User.findOneAndUpdate(
      { email: email.toLowerCase().trim() },
      {
        $set: {
          name: name || undefined,
          homeState,
          category,
          targetBranch,
          phoneNumber: phoneNumber || undefined,
          isProfileComplete: true,
        },
      },
      { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
    ).lean();

    res.json(user);
  } catch (err) {
    console.error(err);
    if (err.name === "ValidationError") {
      return res.status(422).json({ error: err.message });
    }
    res.status(500).json({ error: "Server error saving user profile." });
  }
});

// POST /api/payment/create-order
// Body: { email }
// Creates a Razorpay order for ₹499 (White Coat tier upgrade).
app.post("/api/payment/create-order", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "email is required." });

  try {
    const order = await razorpay.orders.create({
      amount: 49900, // ₹499 in paise
      currency: "INR",
      receipt: `wc_${Date.now()}`,
      notes: { email, tier: "White Coat" },
    });

    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error("Razorpay order creation failed:", err);
    res.status(500).json({ error: "Could not create payment order." });
  }
});

// POST /api/payment/verify
// Body: { razorpay_order_id, razorpay_payment_id, razorpay_signature, email }
// Verifies the HMAC-SHA256 signature. On success, upgrades the user to 'White Coat'.
app.post("/api/payment/verify", async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, email } = req.body;

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !email) {
    return res.status(400).json({ error: "Missing required payment verification fields." });
  }

  const secret = process.env.RAZORPAY_KEY_SECRET || "";
  const body = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    return res.status(400).json({ error: "Payment signature verification failed." });
  }

  // Signature valid — upgrade user tier
  try {
    const user = await User.findOneAndUpdate(
      { email: email.toLowerCase().trim() },
      { $set: { tier: "White Coat" } },
      { upsert: true, new: true }
    ).lean();

    res.json({ success: true, tier: user.tier });
  } catch (err) {
    console.error("Tier upgrade failed:", err);
    res.status(500).json({ error: "Payment verified but tier upgrade failed." });
  }
});

// GET /api/user/shortlist?email=<email>
// Returns the user's shortlist with College documents populated, sorted by order.
app.get("/api/user/shortlist", async (req, res) => {
  const email = (req.query.email || "").toLowerCase().trim();
  if (!email) return res.status(400).json({ error: "email query parameter is required." });

  try {
    const user = await User.findOne({ email })
      .populate({ path: "shortlist.collegeId", model: "College" })
      .lean();

    if (!user) return res.json([]);

    const sorted = (user.shortlist || [])
      .sort((a, b) => a.order - b.order);

    res.json(sorted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error fetching shortlist." });
  }
});

// POST /api/user/shortlist/toggle
// Body: { email, collegeId }
// Adds the college if absent; removes it if present. Returns updated shortlist.
app.post("/api/user/shortlist/toggle", async (req, res) => {
  const { email, collegeId } = req.body;
  if (!email || !collegeId) {
    return res.status(400).json({ error: "email and collegeId are required." });
  }

  try {
    let user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      // Auto-create a minimal user record
      user = await User.create({ email: email.toLowerCase().trim(), shortlist: [] });
    }

    const existingIndex = user.shortlist.findIndex(
      (item) => item.collegeId.toString() === collegeId
    );

    if (existingIndex > -1) {
      // Remove
      user.shortlist.splice(existingIndex, 1);
      // Re-number remaining items sequentially
      user.shortlist.forEach((item, idx) => { item.order = idx + 1; });
    } else {
      // Add at end
      user.shortlist.push({ collegeId, order: user.shortlist.length + 1 });
    }

    await user.save();

    const populated = await User.findById(user._id)
      .populate({ path: "shortlist.collegeId", model: "College" })
      .lean();

    const sorted = (populated.shortlist || []).sort((a, b) => a.order - b.order);
    res.json(sorted);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error toggling shortlist." });
  }
});

// PUT /api/user/shortlist/reorder
// Body: { email, orderedCollegeIds: string[] }
// Mass-updates order fields to match the supplied sequence.
app.put("/api/user/shortlist/reorder", async (req, res) => {
  const { email, orderedCollegeIds } = req.body;
  if (!email || !Array.isArray(orderedCollegeIds)) {
    return res.status(400).json({ error: "email and orderedCollegeIds array are required." });
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) return res.status(404).json({ error: "User not found." });

    // Rebuild shortlist in the supplied order
    user.shortlist = orderedCollegeIds.map((id, idx) => ({
      collegeId: id,
      order: idx + 1,
    }));

    await user.save();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error reordering shortlist." });
  }
});

const PORT = process.env.PORT || 5000;
const HOST = "0.0.0.0"; // explicit binding so Render's ingress router connects correctly

app.listen(PORT, HOST, () => {
  console.log(`Server running on ${HOST}:${PORT}`);
});
