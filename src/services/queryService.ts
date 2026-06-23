import { classifyQuestion } from "../ai/intentClassifier.js";
import { searchDatabase } from "./databaseSearchService.js";
import { searchDocuments } from "./ragSearchService.js";
import { generateAnswer } from "../ai/answerChain.js";

export async function handleQuery(question: string) {
  // 1 y 2. Recibir pregunta y clasificar
  const classification = await classifyQuestion(question);

  // 3. Seguridad: Si es unsupported
  if (classification.source === "unsupported") {
    return {
      question,
      classification,
      answer: "Lo siento, como asistente del call center, no puedo procesar esa solicitud o está fuera de mi alcance.",
      databaseResults: null,
      documentsUsed: []
    };
  }

  let databaseResults = null;
  let documentsUsed: any[] = [];
  let databaseContext = "";
  let documentContext = "";

  // 4 y 6. Consultar base de datos (database o hybrid)
  if (classification.source === "database" || classification.source === "hybrid") {
    databaseResults = await searchDatabase(classification);
    databaseContext = JSON.stringify(databaseResults);
  }

  // 5 y 6. Consultar RAG (rag o hybrid)
  if (classification.source === "rag" || classification.source === "hybrid") {
    documentsUsed = await searchDocuments(question);
    documentContext = documentsUsed.map(d => d.content).join("\n\n");
  }

  // 8. Generar respuesta final en español
  const answer = await generateAnswer({
    question,
    classification,
    databaseContext,
    documentContext
  });

  // 9. Devolver la estructura completa solicitada por el ingeniero
  return {
    question,
    classification,
    answer,
    databaseResults,
    documentsUsed
  };
}