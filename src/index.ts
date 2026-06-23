import express from "express";
import dotenv from "dotenv";
import queryRoutes from "./routes/queryRoutes.js";
import documentRoutes from "./routes/documentRoutes.js";

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Registrar las rutas del proyecto
app.use("/api/documents", documentRoutes);
app.use("/api/query", queryRoutes);

// Manejador global de errores
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error("Error global:", err.stack);
  res.status(500).json({ error: "¡Algo salió mal en el servidor!" });
});

// Levantar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Backend del Call Center IA corriendo en http://localhost:${PORT}`);
});