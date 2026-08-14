import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { chunkText } from "./chunk.js";
import { dataDir } from "./config.js";
import { embedChunks } from "./gemini.js";
import type { InMemoryVectorStore } from "./store.js";
import type { GeminiConfig } from "./types.js";

export async function ingestTxtFiles(
  store: InMemoryVectorStore,
  config: GeminiConfig,
): Promise<void> {
  const names = (await readdir(dataDir)).filter((name) => name.endsWith(".txt"));
  if (names.length === 0) {
    throw new Error(`No .txt files found in ${dataDir}`);
  }

  for (const name of names) {
    const text = await readFile(join(dataDir, name), "utf8");
    const chunks = chunkText(name, text);
    console.log(`[ingest] ${name}: ${text.length} chars → ${chunks.length} chunks`);
    const embedded = await embedChunks(chunks, config);
    store.upsert(embedded);
  }

  console.log(`[ingest] stored ${store.size()} vectors in memory`);
}
