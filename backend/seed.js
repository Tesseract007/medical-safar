const mongoose = require("mongoose");
const dotenv = require("dotenv");
const College = require("./models/College");
const Cutoff = require("./models/Cutoff");

dotenv.config();

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected — starting seed…");

  // ── Clear existing data ────────────────────────────────────────────────────
  await Cutoff.deleteMany({});
  await College.deleteMany({});
  console.log("Existing data cleared.");

  // ── Colleges ──────────────────────────────────────────────────────────────
  const colleges = await College.insertMany([
    {
      name: "AIIMS New Delhi",
      state: "Delhi",
      type: "Government",
      fees: 5000,
    },
    {
      name: "Maulana Azad Medical College",
      state: "Delhi",
      type: "Government",
      fees: 12000,
    },
    {
      name: "Bangalore Medical College and Research Institute",
      state: "Karnataka",
      type: "Government",
      fees: 25000,
    },
    {
      name: "Kasturba Medical College",
      state: "Karnataka",
      type: "Deemed",
      fees: 1800000,
    },
  ]);

  const [aiims, mamc, bmcri, kmc] = colleges;
  console.log(`Inserted ${colleges.length} colleges.`);

  // ── Cutoffs ───────────────────────────────────────────────────────────────
  // Ranks are spread across the full range so every test score returns results.
  const cutoffs = await Cutoff.insertMany([
    // AIIMS New Delhi — elite AIQ band
    {
      collegeId: aiims._id,
      year: 2024,
      category: "General",
      quota: "AIQ",
      round: 1,
      closingRank: 50,
    },
    {
      collegeId: aiims._id,
      year: 2024,
      category: "OBC",
      quota: "AIQ",
      round: 1,
      closingRank: 280,
    },
    {
      collegeId: aiims._id,
      year: 2024,
      category: "SC",
      quota: "AIQ",
      round: 1,
      closingRank: 1100,
    },

    // Maulana Azad — strong but below AIIMS
    {
      collegeId: mamc._id,
      year: 2024,
      category: "General",
      quota: "AIQ",
      round: 1,
      closingRank: 850,
    },
    {
      collegeId: mamc._id,
      year: 2024,
      category: "EWS",
      quota: "AIQ",
      round: 2,
      closingRank: 3200,
    },

    // BMCRI — state government, wider range
    {
      collegeId: bmcri._id,
      year: 2024,
      category: "General",
      quota: "State",
      round: 1,
      closingRank: 8500,
    },
    {
      collegeId: bmcri._id,
      year: 2024,
      category: "OBC",
      quota: "State",
      round: 2,
      closingRank: 22000,
    },
    {
      collegeId: bmcri._id,
      year: 2024,
      category: "SC",
      quota: "State",
      round: 3,
      closingRank: 48000,
    },

    // Kasturba Medical College — private / management, high rank ceiling
    {
      collegeId: kmc._id,
      year: 2024,
      category: "General",
      quota: "Management",
      round: 1,
      closingRank: 120000,
    },
    {
      collegeId: kmc._id,
      year: 2024,
      category: "General",
      quota: "NRI",
      round: 1,
      closingRank: 250000,
    },
  ]);

  console.log(`Inserted ${cutoffs.length} cutoff records.`);
  console.log("Data seeded successfully.");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
