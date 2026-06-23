import { ChatOllama } from "@langchain/ollama";

export const chatModel = new ChatOllama({
  baseUrl: process.env.OLLAMA_BASE_URL || "http://localhost:11434",
  model: process.env.OLLAMA_CHAT_MODEL || "gemma3",
});