import { OllamaEmbeddings } from "@langchain/ollama";

export const embeddingModel = new OllamaEmbeddings({
  baseUrl: process.env.OLLAMA_BASE_URL || "http://localhost:11434",
  model: process.env.OLLAMA_EMBEDDING_MODEL || "nomic-embed-text",
});