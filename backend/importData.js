const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const College = require("./models/College");
const Cutoff = require("./models/Cutoff");

dotenv.config();

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const CSV_PATH = path.join(__dirname, "neet_data.csv");
const BATCH_SIZE = 1000; // flush cutoff inserts every N rows

// ---------------------------------------------------------------------------
// State
// ---------------------------------------------------------------------------

/** college name → ObjectId  (avoids redundant DB queries) */
const collegeCache = {};

let cutoffBatch = [];
let totalRows = 0;
let totalCutoffs = 0;
let totalCollegesCreated = 0;
let errorRows = 0;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Returns the ObjectId for a college, creating the document if it doesn't
 * already exist. Uses collegeCache so each unique college name is only
 * looked up / inserted once per import run.
 *
 * Expected CSV columns (college fields):
 *   college_name, state, type, fees
 */
async function getOrCreateCollege(row) {
  const name = (row.college_name || "").trim();
  if (!name) throw new Error("Missing college_name");

  if (collegeCache[name]) return collegeCache[name];

  // Not cached — check DB first (supports re-running the script safely)
  let college = await College.findOne({ name }).lean();

  if (!college) {
    college = await College.create({
      name,
      state: (row.state || "").trim(),
      type: (row.type || "Government").trim(),
      fees: Number(row.fees) || 0,
    });
    totalCollegesCreated++;
    console.log(`  [+] College created: ${name}`);
  }

  collegeCache[name] = college._id;
  return college._id;
}

/**
 * Flush the current cutoff batch to MongoDB using insertMany.
 */
async function flushBatch() {
  if (cutoffBatch.length === 0) return;
  await Cutoff.insertMany(cutoffBatch, { ordered: false });
  totalCutoffs += cutoffBatch.length;
  console.log(`  [✓] Flushed ${cutoffBatch.length} cutoffs (total: ${totalCutoffs})`);
  cutoffBatch = [];
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function run() {
  // ── Validate CSV exists ───────────────────────────────────────────────────
  if (!fs.existsSync(CSV_PATH)) {
    console.error(`\n[ERROR] CSV file not found at: ${CSV_PATH}`);
    console.error("Create backend/neet_data.csv before running this script.\n");
    console.error("Expected columns:");
    console.error("  college_name, state, type, fees, year, category, quota, round, closing_rank\n");
    process.exit(1);
  }

  // ── Connect to MongoDB ────────────────────────────────────────────────────
  await mongoose.connect(process.env.MONGO_URI);
  console.log("MongoDB connected.\n");

  // ── Stream & parse ────────────────────────────────────────────────────────
  console.log(`Reading: ${CSV_PATH}`);
  console.log(`Batch size: ${BATCH_SIZE} rows\n`);

  await new Promise((resolve, reject) => {
    fs.createReadStream(CSV_PATH)
      .pipe(csv({ trim: true, skipEmptyLines: true }))
      .on("data", async function (row) {
        // Pause the stream while we do async work so we don't accumulate
        // thousands of unresolved promises simultaneously.
        this.pause();
        totalRows++;

        try {
          const collegeId = await getOrCreateCollege(row);

          cutoffBatch.push({
            collegeId,
            year: Number(row.year),
            category: (row.category || "").trim(),
            quota: (row.quota || "").trim(),
            round: Number(row.round),
            closingRank: Number(row.closing_rank),
          });

          if (cutoffBatch.length >= BATCH_SIZE) {
            await flushBatch();
          }
        } catch (err) {
          errorRows++;
          console.warn(`  [!] Row ${totalRows} skipped — ${err.message}`);
        }

        this.resume();
      })
      .on("end", resolve)
      .on("error", reject);
  });

  // Flush any remaining records
  await flushBatch();

  // ── Summary ───────────────────────────────────────────────────────────────
  console.log("\n─────────────────────────────────");
  console.log("Data seeded successfully.");
  console.log(`  Rows processed   : ${totalRows}`);
  console.log(`  Cutoffs inserted : ${totalCutoffs}`);
  console.log(`  Colleges created : ${totalCollegesCreated}`);
  console.log(`  Colleges cached  : ${Object.keys(collegeCache).length}`);
  console.log(`  Rows skipped     : ${errorRows}`);
  console.log("─────────────────────────────────\n");

  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error("\n[FATAL]", err);
  process.exit(1);
});
