import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { config as loadEnv } from "dotenv";
import type { OpenAiConfig } from "./types.js";

export const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
export const dataDir = join(projectRoot, "data");

loadEnv({ path: join(projectRoot, ".env") });

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing ${name}. Copy .env.example to .env and set your key.`);
  }
  return value;
}

export function loadOpenAiConfig(): OpenAiConfig {
  return {
    apiKey: requiredEnv("OPENAI_API_KEY"),
    embeddingModel: process.env.OPENAI_EMBEDDING_MODEL ?? "text-embedding-3-small",
    chatModel: process.env.OPENAI_CHAT_MODEL ?? "gpt-4o-mini",
  };
}
