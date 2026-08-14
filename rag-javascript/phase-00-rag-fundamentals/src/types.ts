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

export interface OpenAiConfig {
  apiKey: string;
  embeddingModel: string;
  chatModel: string;
}
