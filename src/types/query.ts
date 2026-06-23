export type QuerySource = "database" | "rag" | "hybrid" | "general" | "unsupported";

export interface IntentClassification {
  source: QuerySource;
  intent: string;
  confidence: number;
  entities: {
    table: "agents" | "campaigns" | "leads" | "calls" | null;
    leadStatus: string | null;
    interestLevel: string | null;
    agentName: string | null;
    campaignStatus: string | null;
    documentTopic: string | null;
  };
}

export interface DocumentResult {
  content: string;
  metadata: Record<string, any>;
}

export interface QueryResponse {
  question: string;
  classification: IntentClassification;
  answer: string;
  databaseResults?: any;
  documentsUsed?: DocumentResult[];
}