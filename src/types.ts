export interface SafetyScore {
  overall: number;
  password: number;
  privacy: number;
  browsing: number;
}

export interface Activity {
  id: string;
  type: 'scan' | 'password' | 'url' | 'privacy' | 'tip';
  title: string;
  description: string;
  timestamp: Date;
  risk?: 'low' | 'medium' | 'high';
}

export interface ThreatAnalysis {
  riskScore: number;
  riskLevel: 'safe' | 'low' | 'medium' | 'high' | 'critical';
  threats: ThreatResult[];
  summary: string;
  recommendations: string[];
  analyzedAt: Date;
  messageLength: number;
  detectionDetails: DetectionDetail[];
}

export interface ThreatResult {
  type: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
  matchedKeywords?: string[];
}

export interface DetectionDetail {
  category: string;
  detected: boolean;
  confidence: number;
  indicators: string[];
}

export interface PasswordAnalysis {
  score: number;
  strength: 'weak' | 'fair' | 'good' | 'strong' | 'excellent';
  length: number;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumbers: boolean;
  hasSymbols: boolean;
  suggestions: string[];
  timeToCrack: string;
}

export interface URLAnalysis {
  url: string;
  isSafe: boolean;
  riskScore: number;
  hasHTTPS: boolean;
  domain: string;
  issues: string[];
  recommendations: string[];
}

export interface PrivacyQuestion {
  id: string;
  category: string;
  question: string;
  options: { value: number; label: string }[];
}

export interface PrivacyResult {
  score: number;
  level: 'poor' | 'fair' | 'good' | 'excellent';
  categories: { name: string; score: number; recommendations: string[] }[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
