
export enum Tab {
  DASHBOARD = 'DASHBOARD',
  DISPUTES = 'DISPUTES',
  PROPERTY = 'PROPERTY',
  COMMUNITY = 'COMMUNITY',
  LIBRARY = 'LIBRARY',
  ASSISTANT = 'ASSISTANT'
}

export enum Language {
  ENGLISH = 'EN',
  HINDI = 'HI',
  KANNADA = 'KA'
}

export enum ResolverCategory {
  TRAFFIC = 'Traffic Challan',
  CONSUMER = 'Consumer Dispute',
  BANKING = 'Bank/UPI Error',
  FLIGHT = 'Flight Refund',
  RTI = 'RTI Request'
}

export type PropertyUserType = 'TENANT' | 'LANDLORD';

export enum PropertyAction {
  EVICTION = 'EVICTION_NOTICE',
  DEMAND = 'RENT_DEMAND',
  LEASE = 'DRAFT_LEASE',
  MAINTENANCE = 'REQUEST_MAINTENANCE',
  VACATE = 'NOTICE_TO_VACATE'
}

export interface EscalationLadder {
  level1: string; // Amicable
  level2: string; // Formal Grievance
  level3: string; // Legal Threat
}

export interface GeneratedDraft {
  summary: string;
  draft: string;
  type: string;
  escalation: EscalationLadder;
}

export interface Petition {
  id: string;
  title: string;
  description: string;
  signatures: number;
  target: number;
  location: string;
  isGenerated: boolean;
  image?: string;
  status?: 'Pending' | 'Resolved' | 'Sent';
  date?: string;
  letter?: string;
}

export interface VolunteerProfile {
  name: string;
  skills: string[];
  isAvailable: boolean;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  feedback?: 'up' | 'down';
}

export interface LegalFact {
  id: string;
  fact: string;
  category: string;
}

export interface LawResult {
  title: string;
  section: string;
  description: string;
  punishment: string;
  relevance: string;
  type: 'Central' | 'State';
}
