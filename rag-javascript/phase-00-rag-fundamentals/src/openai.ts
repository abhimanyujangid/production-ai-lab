import { loggedFetch, readJson } from "./http.js";
import type { Chunk, EmbeddedChunk, OpenAiConfig } from "./types.js";

const EMBEDDINGS_URL = "https://api.openai.com/v1/embeddings";
const CHAT_URL = "https://api.openai.com/v1/chat/completions";

interface EmbeddingsResponse {
  data: Array<{ embedding: number[]; index: number }>;
}

interface ChatResponse {
  choices: Array<{
    message?: { content?: string };
  }>;
}

function authHeaders(apiKey: string): Record<string, string> {
  return {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };
}

export async function embedTexts(
  texts: string[],
  config: OpenAiConfig,
  purpose: string,
): Promise<number[][]> {
  if (texts.length === 0) {
    return [];
  }

  const response = await loggedFetch(EMBEDDINGS_URL, purpose, {
    method: "POST",
    headers: authHeaders(config.apiKey),
    body: JSON.stringify({
      model: config.embeddingModel,
      input: texts,
    }),
  });

  const json = await readJson<EmbeddingsResponse>(response, purpose);
  const byIndex = new Map(json.data.map((item) => [item.index, item.embedding]));

  return texts.map((_, index) => {
    const embedding = byIndex.get(index);
    if (!embedding) {
      throw new Error(`Embedding missing for input index ${index}`);
    }
    return embedding;
  });
}

export async function embedChunks(
  chunks: Chunk[],
  config: OpenAiConfig,
): Promise<EmbeddedChunk[]> {
  const vectors = await embedTexts(
    chunks.map((chunk) => chunk.text),
    config,
    "embed document chunks during ingestion",
  );

  return chunks.map((chunk, index) => {
    const embedding = vectors[index];
    if (!embedding) {
      throw new Error(`Embedding missing for chunk ${chunk.id}`);
    }
    return { ...chunk, embedding };
  });
}

export async function generateAnswer(
  question: string,
  contextChunks: Array<{ source: string; text: string }>,
  config: OpenAiConfig,
): Promise<string> {
  const context = contextChunks
    .map((chunk, i) => `[${i + 1}] (${chunk.source})\n${chunk.text}`)
    .join("\n\n");

  const purpose = "generate grounded answer from retrieved chunks";
  const response = await loggedFetch(CHAT_URL, purpose, {
    method: "POST",
    headers: authHeaders(config.apiKey),
    body: JSON.stringify({
      model: config.chatModel,
      temperature: 0,
      messages: [
        {
          role: "system",
          content:
            "Answer only using the provided context. If the context does not contain the answer, say you do not know. Cite chunk numbers like [1].",
        },
        {
          role: "user",
          content: `Context:\n${context}\n\nQuestion: ${question}`,
        },
      ],
    }),
  });

  const json = await readJson<ChatResponse>(response, purpose);
  const content = json.choices[0]?.message?.content?.trim();
  if (!content) {
    throw new Error("Chat completion returned empty content");
  }
  return content;
}
