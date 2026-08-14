import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";
import type { GeminiConfig } from "./types.js";

export const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
export const dataDir = join(projectRoot, "data");

loadEnv({ path: join(projectRoot, ".env") });

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing ${name}. Copy .env.example to .env and set your AI Studio key.`);
  }
  return value;
}

export function loadGeminiConfig(): GeminiConfig {
  return {
    apiKey: requiredEnv("GEMINI_API_KEY"),
    embeddingModel: process.env.GEMINI_EMBEDDING_MODEL ?? "gemini-embedding-001",
    chatModel: process.env.GEMINI_CHAT_MODEL ?? "gemini-2.5-flash",
  };
}
