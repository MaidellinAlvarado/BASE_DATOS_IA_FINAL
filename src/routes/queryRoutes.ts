import { Router } from "express";
import { handleQuery } from "../services/queryService.js";

const router = Router();

// Endpoint POST /api/query
router.post("/", async (req, res): Promise<any> => {
  try {
    const { question } = req.body;
    
    if (!question) {
      return res.status(400).json({ error: "La propiedad 'question' es obligatoria." });
    }

    const result = await handleQuery(question);
    return res.status(200).json(result);
  } catch (error) {
    console.error("Error en la ruta de consulta:", error);
    return res.status(500).json({ error: "Error interno procesando la consulta." });
  }
});

export default router;