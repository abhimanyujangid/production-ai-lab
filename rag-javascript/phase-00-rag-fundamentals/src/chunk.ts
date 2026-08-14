import type { Chunk } from "./types.js";

const DEFAULT_CHUNK_SIZE = 400;
const DEFAULT_OVERLAP = 50;

/**
 * Fixed-size character chunks with a small overlap so a sentence
 * split across a boundary still shows up in at least one chunk.
 */
export function chunkText(
  source: string,
  text: string,
  chunkSize = DEFAULT_CHUNK_SIZE,
  overlap = DEFAULT_OVERLAP,
): Chunk[] {
  if (chunkSize <= 0) {
    throw new Error("chunkSize must be > 0");
  }
  if (overlap < 0 || overlap >= chunkSize) {
    throw new Error("overlap must be >= 0 and < chunkSize");
  }

  const normalized = text.replace(/\r\n/g, "\n").trim();
  if (normalized.length === 0) {
    return [];
  }

  const chunks: Chunk[] = [];
  let start = 0;
  let index = 0;

  while (start < normalized.length) {
    const end = Math.min(start + chunkSize, normalized.length);
    const slice = normalized.slice(start, end).trim();
    if (slice.length > 0) {
      chunks.push({
        id: `${source}#${index}`,
        source,
        text: slice,
      });
      index += 1;
    }
    if (end >= normalized.length) {
      break;
    }
    start += chunkSize - overlap;
  }

  return chunks;
}
