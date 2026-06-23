import { supabaseClient } from "../db/supabaseClient.js";
import { IntentClassification } from "../types/query.js";

export async function searchDatabase(classification: IntentClassification) {
  const { entities, intent } = classification;
  let results = {};

  try {
    // Casos mínimos requeridos por el proyecto
    if (entities.table === "campaigns" || intent.includes("campaña")) {
      const { data } = await supabaseClient
        .from("campaigns")
        .select("id, name, product_name, status, start_date, end_date")
        .eq("status", "active");
      results = { ...results, campaigns: data };
    }

    if (entities.table === "leads" || intent.includes("prospecto")) {
      // Prospectos interesados o de alto interés
      const { data: highInterest } = await supabaseClient
        .from("leads")
        .select("*")
        .eq("interest_level", "high");
      
      results = { ...results, highInterestLeads: highInterest };
    }

    if (entities.table === "calls" || intent.includes("llamada") || intent.includes("seguimiento")) {
      // Llamadas con scheduled_follow_up
      const { data: followUps } = await supabaseClient
        .from("calls")
        .select("id, lead_id, agent_id, result, notes")
        .eq("result", "scheduled_follow_up");
      
      results = { ...results, followUpCalls: followUps };
    }

    return results;
  } catch (error) {
    console.error("Error al consultar la base de datos:", error);
    return { error: "Hubo un problema consultando la base." };
  }
}