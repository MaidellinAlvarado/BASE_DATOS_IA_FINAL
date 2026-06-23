import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { Document } from "@langchain/core/documents";
import { SupabaseVectorStore } from "@langchain/community/vectorstores/supabase";
import { embeddingModel } from "../ai/embeddingModel.js";
import { supabaseClient } from "../db/supabaseClient.js";

export async function ingestTextDocument(
  title: string,
  category: string,
  content: string,
  tags: string,
  filename: string
) {
  try {
    // 1. Crear el Documento de LangChain
    const doc = new Document({
      pageContent: content,
      metadata: {
        title: title || "Sin título",
        category: category || "General",
        tags: tags || "",
        filename: filename
      },
    });

    // 2. Configuración sugerida del divisor de texto
    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 800,
      chunkOverlap: 120,
    });

    // 3. Dividir el documento en chunks
    const chunks = await splitter.splitDocuments([doc]);

    // 4. Generar embeddings y guardar en SupabaseVectorStore
    await SupabaseVectorStore.fromDocuments(
      chunks,
      embeddingModel,
      {
        client: supabaseClient,
        tableName: "documents",
        queryName: "match_documents",
      }
    );

    return { success: true, chunksCreated: chunks.length };
  } catch (error) {
    console.error("Error en la ingesta del documento:", error);
    throw new Error("No se pudo procesar y guardar el documento.");
  }
}