# Backend Inteligente - Call Center de Ventas IA

Este proyecto es un backend desarrollado con Node.js, TypeScript y Express, diseñado para un call center de ventas. Implementa un orquestador inteligente que separa la clasificación de intención de la generación final, decidiendo si debe buscar información estructurada en PostgreSQL, buscar contexto en documentos `.txt` mediante RAG, combinar ambas fuentes 


## Arquitectura y Tecnologías
- **Backend:** Node.js, Express, TypeScript.
- **Base de Datos:** Supabase
- **Inteligencia Artificial:** Ollama ejecutando modelos locales.
  - *Chat/Generación:* `gemma3`
  - *Embeddings:* `nomic-embed-text`
- **Orquestación IA:** LangChain 

## Estructura del Proyecto
- `src/ai/`: Configuración de modelos locales, prompts, clasificador de intención y la cadena de generación final.
- `src/services/`: Lógica de negocio separada por dominios (Búsqueda DB, Búsqueda RAG, Ingesta de documentos y Orquestación).
- `src/routes/`: Controladores de los endpoints de la API (`/api/query` y `/api/documents/ingest`).
- `database.sql`: Script completo con la creación de tablas, inserción de datos, habilitación de la extensión vectorial y la función `match_documents`.
- `.env.example`, `package.json` y `tsconfig.json` ubicados en la raíz del proyecto.

## Instrucciones de Ejecución

### 1. Configuración de Entorno
Renombrar el archivo `.env.example` a `.env` y configurar las credenciales:
```env
PORT=3000
SUPABASE_URL=https://mwrtnfweubhttqhmfpwz.supabase.co
SUPABASE_SERVICE_ROLE_KEY=sb_secret_ZvE0HQXGkgVdNvA5wLkcmA_kXuSON3K
OLLAMA_BASE_URL=http://127.0.0.1:11434
OLLAMA_CHAT_MODEL=gemma3
OLLAMA_EMBEDDING_MODEL=nomic-embed-text