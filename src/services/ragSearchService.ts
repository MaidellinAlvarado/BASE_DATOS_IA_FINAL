import { SupabaseVectorStore } from "@langchain/community/vectorstores/supabase";
import { embeddingModel } from "../ai/embeddingModel.js";
import { supabaseClient } from "../db/supabaseClient.js";

export async function searchDocuments(searchText: string) {
  try {
    // Crear la instancia del VectorStore conectada a Supabase
    const vectorStore = new SupabaseVectorStore(embeddingModel, {
      client: supabaseClient,
      tableName: "documents",
      queryName: "match_documents",
    });

    // Realizar la búsqueda de similitud
    const relevantDocs = await vectorStore.similaritySearch(searchText, 4);

    // Mapear el resultado para devolver solo content y metadata
    return relevantDocs.map(doc => ({
      content: doc.pageContent,
      metadata: doc.metadata
    }));
  } catch (error) {
    console.error("Error al buscar:", error);
    return [];
  }
}