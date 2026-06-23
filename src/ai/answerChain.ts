import { StringOutputParser } from "@langchain/core/output_parsers";
import { chatModel } from "./chatModel.js";
import { answerPrompt } from "./prompts.js";
import { IntentClassification } from "../types/query.js";

export async function generateAnswer(input: {
  question: string;
  classification: IntentClassification;
  databaseContext: string;
  documentContext: string;
}) {
  // Crear la cadena de procesamiento de la respuesta
  const chain = answerPrompt.pipe(chatModel).pipe(new StringOutputParser());
  
  return await chain.invoke({
    classification: JSON.stringify(input.classification),
    databaseContext: input.databaseContext || "Sin datos de base de datos.",
    documentContext: input.documentContext || "Sin documentos relevantes.",
    question: input.question,
  });
}