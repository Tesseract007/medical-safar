const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");
const { OpenAI } = require("openai");
const { Pinecone } = require("@pinecone-database/pinecone");

dotenv.config();

const PINECONE_INDEX = "medical-safar-rules";
const TXT_PATH = path.join(__dirname, "data", "counseling_rules.txt");

async function run() {
  console.log("═══════════════════════════════════════════════");
  console.log("  Medical Safar — Pinecone RAG Seeder (REST Bypass)");
  console.log("═══════════════════════════════════════════════\n");

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
  
  // 1. Get your specific database URL from Pinecone
  const indexInfo = await pc.describeIndex(PINECONE_INDEX);
  const host = indexInfo.host;

  console.log(`📄 Reading text file: ${TXT_PATH}`);
  const rawText = fs.readFileSync(TXT_PATH, "utf8");

  console.log("✂️  Chunking text...");
  const cleaned = rawText.replace(/\r\n/g, "\n").replace(/[ \t]+/g, " ").trim();
  const chunks = [];
  let start = 0;
  
  while (start < cleaned.length) {
    let end = start + 1000;
    if (end < cleaned.length) {
      while (end > start && !/\s/.test(cleaned[end])) end--;
      if (end === start) end = start + 1000;
    } else {
      end = cleaned.length;
    }
    chunks.push(cleaned.slice(start, end).trim());
    start += 850;
  }
  console.log(`   ✓ Created ${chunks.length} chunks.`);

  console.log(`\n🤖 Generating embeddings...`);
  const vectors = [];
  
  for (let i = 0; i < chunks.length; i++) {
    process.stdout.write(`\r   Generating embedding for chunk ${i + 1}/${chunks.length}...`);
    const embeddingRes = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: chunks[i],
    });
    
    vectors.push({
      id: `chunk-${i + 1}`,
      values: embeddingRes.data[0].embedding,
      metadata: { text: chunks[i] },
    });
  }

  // 2. The Bypass: Fire raw JSON directly to the REST API
  console.log(`\n\n🚀 Bypassing SDK... Upserting directly to REST API (${host})...`);
  
  const response = await fetch(`https://${host}/vectors/upsert`, {
    method: "POST",
    headers: {
      "Api-Key": process.env.PINECONE_API_KEY,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ vectors: vectors })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`REST API Failed: ${errorText}`);
  }

  console.log(`\n✅ Successfully seeded Pinecone via REST!`);
  process.exit(0);
}

run().catch((err) => {
  console.error("\n[FATAL]", err);
  process.exit(1);
});