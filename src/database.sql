-- Activar la extensión para embeddings vectoriales
CREATE EXTENSION IF NOT EXISTS vector;

-- Crear tabla de documentos con campos para contenido, metadatos y embeddings
create table documents (
  id bigserial primary key,
  content text not null,
  metadata jsonb default '{}'::jsonb,
  embedding vector(768)
);
-- Crear tabla de agentes, campañas, leads y llamadas--
CREATE TABLE agents (
    id SERIAL PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    status TEXT NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE campaigns (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    product_name TEXT NOT NULL,
    status TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE leads (
    id SERIAL PRIMARY KEY,
    campaign_id INTEGER REFERENCES campaigns(id),
    full_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT,
    status TEXT NOT NULL,
    interest_level TEXT,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE calls (
    id SERIAL PRIMARY KEY,
    lead_id INTEGER REFERENCES leads(id),
    agent_id INTEGER REFERENCES agents(id),
    call_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    result TEXT NOT NULL,
    notes TEXT,
    metadata JSONB DEFAULT '{}'::jsonb
);

-- Función para insertar documentos con embeddings

create or replace function match_documents (
  query_embedding vector(768),
  match_count int default 5,
  filter jsonb default '{}'
) returns table (
  id bigint,
  content text,
  metadata jsonb,
  similarity float
) language plpgsql as $$
begin
  return query
  select
    documents.id,
    documents.content,
    documents.metadata,
    1 - (documents.embedding <=> query_embedding) as similarity
  from documents
  where documents.metadata @> filter
  order by documents.embedding <=> query_embedding
  limit match_count;
end;
$$;

-- Índices  
CREATE INDEX idx_agents_status ON agents(status);
CREATE INDEX idx_campaigns_status ON campaigns(status);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_interest ON leads(interest_level);
CREATE INDEX idx_calls_result ON calls(result);
CREATE INDEX idx_metadata_agents ON agents USING GIN (metadata);
CREATE INDEX idx_metadata_campaigns ON campaigns USING GIN (metadata);
CREATE INDEX idx_metadata_leads ON leads USING GIN (metadata);
CREATE INDEX idx_metadata_calls ON calls USING GIN (metadata);

-- Data de prueba 
INSERT INTO agents (full_name, email, status) VALUES 
('Juan Pérez', 'juan@callcenter.com', 'active'),
('María López', 'maria@callcenter.com', 'active');

INSERT INTO campaigns (name, product_name, status, start_date, end_date) VALUES 
('Campaña Verano', 'Seguro de Viaje', 'active', '2026-06-01', '2026-08-31'),
('Campaña Invierno', 'Seguro de Auto', 'inactive', '2025-12-01', '2026-02-28');

INSERT INTO leads (campaign_id, full_name, phone, email, status, interest_level) VALUES 
(1, 'Carlos Gómez', '555-0101', 'carlos@mail.com', 'new', 'high'),
(1, 'Ana Torres', '555-0102', 'ana@mail.com', 'contacted', 'medium'),
(2, 'Luis Ruiz', '555-0103', 'luis@mail.com', 'closed', 'low');

INSERT INTO calls (lead_id, agent_id, result, notes) VALUES 
(1, 1, 'scheduled_follow_up', 'El cliente está muy interesado, llamar mañana.'),
(2, 2, 'not_interested', 'No tiene tiempo en este momento.');