export enum CaseType {
  CIVIL = 'Civil',
  CRIMINAL = 'Criminal',
  FAMILY = 'Family',
  CORPORATE = 'Corporate',
  CONSTITUTIONAL = 'Constitutional'
}

export enum CaseStatus {
  ACTIVE = 'Active',
  PENDING = 'Pending',
  CLOSED = 'Closed',
  DISMISSED = 'Dismissed'
}

export interface Client {
  id: string;
  name: string;
  contact: string;
  email: string;
}

export interface CaseDocument {
  id: string;
  name: string;
  type: 'Order' | 'Evidence' | 'Petition' | 'Other';
  content?: string; // For RAG/Search context
  uploadDate: string;
}

export interface Case {
  id: string;
  caseNumber: string;
  title: string;
  client: Client;
  type: CaseType;
  court: string;
  filingDate: string;
  status: CaseStatus;
  nextHearing?: string;
  opposingParty: string;
  description: string;
  documents: CaseDocument[];
  notes: string;
}

export interface DraftRequest {
  type: string; // e.g., 'Vakalatnama', 'Bail Petition'
  context: string;
  tone: 'Formal' | 'Persuasive' | 'Neutral';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
