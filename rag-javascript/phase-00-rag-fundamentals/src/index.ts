import { ingestTxtFiles } from "./ingest.js";
import { generateAnswer, embedTexts } from "./gemini.js";
import { loadGeminiConfig } from "./config.js";
import { InMemoryVectorStore } from "./store.js";

const DEFAULT_TOP_K = 3;

async function main(): Promise<void> {
  const question = process.argv.slice(2).join(" ").trim();
  if (!question) {
    console.error('Usage: npm start -- "your question"');
    process.exit(1);
  }

  const config = loadGeminiConfig();
  const store = new InMemoryVectorStore();

  console.log("\n=== INGESTION (offline) ===");
  await ingestTxtFiles(store, config);

  console.log("\n=== QUERY ===");
  const [queryEmbedding] = await embedTexts(
    [question],
    config,
    "embed user question for retrieval",
    "RETRIEVAL_QUERY",
  );
  if (!queryEmbedding) {
    throw new Error("Failed to embed question");
  }

  const hits = store.search(queryEmbedding, DEFAULT_TOP_K);
  console.log(`[retrieve] top-${DEFAULT_TOP_K} chunks:`);
  for (const hit of hits) {
    console.log(`  ${hit.id}  score=${hit.score.toFixed(4)}`);
  }

  const answer = await generateAnswer(question, hits, config);

  console.log("\n=== ANSWER ===");
  console.log(answer);
  console.log("\n=== CONTEXT USED ===");
  for (const [i, hit] of hits.entries()) {
    console.log(`\n[${i + 1}] ${hit.id} (${hit.score.toFixed(4)})\n${hit.text}`);
  }
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(message);
  process.exit(1);
});
