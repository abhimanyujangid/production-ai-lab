import { loggedFetch, readJson } from "./http.js";
import type { Chunk, EmbeddedChunk, EmbeddingTask, GeminiConfig } from "./types.js";

const MODELS_URL = "https://generativelanguage.googleapis.com/v1beta/models";

interface BatchEmbedResponse {
  embeddings?: Array<{ values?: number[] }>;
}

interface GenerateResponse {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
  }>;
}

function authHeaders(apiKey: string): Record<string, string> {
  return {
    "Content-Type": "application/json",
    "x-goog-api-key": apiKey,
  };
}

function embedUrl(model: string): string {
  return `${MODELS_URL}/${model}:batchEmbedContents`;
}

function chatUrl(model: string): string {
  return `${MODELS_URL}/${model}:generateContent`;
}

export async function embedTexts(
  texts: string[],
  config: GeminiConfig,
  purpose: string,
  taskType: EmbeddingTask,
): Promise<number[][]> {
  if (texts.length === 0) {
    return [];
  }

  const response = await loggedFetch(embedUrl(config.embeddingModel), purpose, {
    method: "POST",
    headers: authHeaders(config.apiKey),
    body: JSON.stringify({
      requests: texts.map((text) => ({
        model: `models/${config.embeddingModel}`,
        content: { parts: [{ text }] },
        taskType,
      })),
    }),
  });

  const json = await readJson<BatchEmbedResponse>(response, purpose);
  const embeddings = json.embeddings ?? [];

  return texts.map((_, index) => {
    const values = embeddings[index]?.values;
    if (!values || values.length === 0) {
      throw new Error(`Embedding missing for input index ${index}`);
    }
    return values;
  });
}

export async function embedChunks(
  chunks: Chunk[],
  config: GeminiConfig,
): Promise<EmbeddedChunk[]> {
  const vectors = await embedTexts(
    chunks.map((chunk) => chunk.text),
    config,
    "embed document chunks during ingestion",
    "RETRIEVAL_DOCUMENT",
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
  config: GeminiConfig,
): Promise<string> {
  const context = contextChunks
    .map((chunk, i) => `[${i + 1}] (${chunk.source})\n${chunk.text}`)
    .join("\n\n");

  const purpose = "generate grounded answer from retrieved chunks";
  const response = await loggedFetch(chatUrl(config.chatModel), purpose, {
    method: "POST",
    headers: authHeaders(config.apiKey),
    body: JSON.stringify({
      systemInstruction: {
        parts: [
          {
            text: "Answer only using the provided context. If the context does not contain the answer, say you do not know. Cite chunk numbers like [1].",
          },
        ],
      },
      contents: [
        {
          role: "user",
          parts: [{ text: `Context:\n${context}\n\nQuestion: ${question}` }],
        },
      ],
      generationConfig: { temperature: 0 },
    }),
  });

  const json = await readJson<GenerateResponse>(response, purpose);
  const content = json.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("")
    .trim();
  if (!content) {
    throw new Error("Gemini returned empty content");
  }
  return content;
}
