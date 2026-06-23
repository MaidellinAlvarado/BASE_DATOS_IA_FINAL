import { StructuredOutputParser } from "@langchain/core/output_parsers";
import { z } from "zod";
import { chatModel } from "./chatModel.js";
import { classificationPrompt } from "./prompts.js";
import { IntentClassification } from "../types/query.js";

// Definimos el esquema estricto usando Zod
const classificationSchema = z.object({
  source: z.enum(["database", "rag", "hybrid", "general", "unsupported"]),
  intent: z.string(),
  confidence: z.number(),
  entities: z.object({
    table: z.enum(["agents", "campaigns", "leads", "calls"]).nullable(),
    leadStatus: z.string().nullable(),
    interestLevel: z.string().nullable(),
    agentName: z.string().nullable(),
    campaignStatus: z.string().nullable(),
    documentTopic: z.string().nullable(),
  }),
});

// Creamos un parser de salida estructurada a partir del esquema definido
const parser = StructuredOutputParser.fromZodSchema(classificationSchema);

export async function classifyQuestion(question: string): Promise<IntentClassification> {
  // Construimos la cadena: Prompt -> Modelo -> Parser de JSON
  const chain = classificationPrompt.pipe(chatModel).pipe(parser);
  
  try {
    const response = await chain.invoke({
      question: question,
      format_instructions: parser.getFormatInstructions(),
    });
    
    return response as IntentClassification;
  } catch (error) {
    console.error("Error al clasificar la pregunta:", error);
    
    // En caso de error, devolvemos una clasificación por defecto indicando que no se pudo procesar la pregunta
    return {
      source: "unsupported",
      intent: "error_parsing",
      confidence: 0,
      entities: {
        table: null,
        leadStatus: null,
        interestLevel: null,
        agentName: null,
        campaignStatus: null,
        documentTopic: null,
      },
    };
  }
}