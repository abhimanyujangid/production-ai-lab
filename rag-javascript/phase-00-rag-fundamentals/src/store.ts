import type { EmbeddedChunk, ScoredChunk } from "./types.js";

export class InMemoryVectorStore {
  private readonly items: EmbeddedChunk[] = [];

  upsert(chunks: EmbeddedChunk[]): void {
    this.items.push(...chunks);
  }

  size(): number {
    return this.items.length;
  }

  search(queryEmbedding: number[], topK: number): ScoredChunk[] {
    if (topK <= 0) {
      return [];
    }

    return this.items
      .map((item) => ({
        ...item,
        score: cosineSimilarity(queryEmbedding, item.embedding),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  }
}

export function cosineSimilarity(a: number[], b: number[]): number {
  if (a.length !== b.length) {
    throw new Error(`Vector length mismatch: ${a.length} vs ${b.length}`);
  }

  let dot = 0;
  let magA = 0;
  let magB = 0;

  for (let i = 0; i < a.length; i += 1) {
    const av = a[i] ?? 0;
    const bv = b[i] ?? 0;
    dot += av * bv;
    magA += av * av;
    magB += bv * bv;
  }

  const denom = Math.sqrt(magA) * Math.sqrt(magB);
  return denom === 0 ? 0 : dot / denom;
}
