import { Router } from "express";
import multer from "multer";
import { ingestTextDocument } from "../services/documentIngestionService.js";

const router = Router();

// Configuración de multer con almacenamiento en memoria
const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (req, file, cb) => {
    // Validar que sea un archivo .txt
    if (file.mimetype === "text/plain" || file.originalname.endsWith(".txt")) {
      cb(null, true);
    } else {
      cb(new Error("Solo se permiten archivos .txt"));
    }
  }
});

// Endpoint POST /api/documents/ingest
router.post("/ingest", upload.single("file"), async (req, res): Promise<any> => {
  try {
    // Rechazar si no hay archivo
    if (!req.file) {
      return res.status(400).json({ error: "El archivo .txt es obligatorio." });
    }

    // Lectura del archivo en UTF-8
    const content = req.file.buffer.toString("utf-8");

    // Rechazar archivos vacíos
    if (!content.trim()) {
      return res.status(400).json({ error: "El archivo no puede estar vacío." });
    }

    // Extraer campos opcionales del body
    const { title, category, tags } = req.body;

    // Llamar al servicio de ingesta
    const result = await ingestTextDocument(
      title,
      category,
      content,
      tags,
      req.file.originalname
    );

    return res.status(200).json({
      message: "Documento procesado correctamente",
      ...result
    });

  } catch (error: any) {
    console.error("Error en la carga:", error);
    return res.status(500).json({ error: error.message || "Error interno al cargar el archivo." });
  }
});

export default router;