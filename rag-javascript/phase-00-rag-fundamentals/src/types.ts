export interface Chunk {
  id: string;
  source: string;
  text: string;
}

export interface EmbeddedChunk extends Chunk {
  embedding: number[];
}

export interface ScoredChunk extends EmbeddedChunk {
  score: number;
}

export interface GeminiConfig {
  apiKey: string;
  embeddingModel: string;
  chatModel: string;
}

export type EmbeddingTask = "RETRIEVAL_DOCUMENT" | "RETRIEVAL_QUERY";
