export type VerdictType = 
  | 'TRUE' 
  | 'MOSTLY_TRUE' 
  | 'PARTIALLY_TRUE' 
  | 'MOSTLY_FALSE' 
  | 'FALSE' 
  | 'UNVERIFIED' 
  | 'CONFLICTING_EVIDENCE'
  | 'LIKELY_TRUE'
  | 'LIKELY_FALSE';

export type ClaimImportance = 'HIGH' | 'MEDIUM' | 'LOW';

export type ClaimVerdict = 
  | 'TRUE' 
  | 'MOSTLY_TRUE' 
  | 'PARTIALLY_TRUE' 
  | 'MOSTLY_FALSE' 
  | 'FALSE' 
  | 'UNVERIFIED'
  | 'SUPPORTED'
  | 'PARTIALLY_SUPPORTED'
  | 'UNSUPPORTED'
  | 'CONTRADICTED';

export type EvidenceType = 
  | 'DIRECT_CONFIRMATION' 
  | 'STRONG_SUPPORT' 
  | 'PARTIAL_SUPPORT' 
  | 'CONTRADICTION' 
  | 'WEAK_SUPPORT' 
  | 'CONTEXT_ONLY' 
  | 'IRRELEVANT';

export type EvidenceStrength = 'VERY STRONG' | 'STRONG' | 'MODERATE' | 'WEAK';

export type SourceCategory = 
  | 'Scientific Institution'
  | 'Government Agency'
  | 'Academic Research'
  | 'Established News Organization'
  | 'Official Organization'
  | 'Primary Source'
  | 'Fact-Checking Organization';

export type ReliabilityRating = 'VERY HIGH' | 'HIGH' | 'MODERATE' | 'LOW' | 'UNKNOWN';

export type SourceTier = 'Tier 1 — Primary Authoritative' | 'Tier-1 Verified Press' | 'Tier 2 — Reliable Secondary' | 'Tier 3 — Third-Party / Unknown';

export interface EvidenceSource {
  id: string;
  name: string;
  title: string;
  publicationDate?: string;
  url: string;
  relevantQuote: string;
  category: SourceCategory;
  reliabilityRating: ReliabilityRating;
  qualityScore?: number; // 0–100
  tier?: SourceTier;
  reliabilityReason: string;
  domainName: string;
  supportsOrContradicts?: 'SUPPORTS' | 'CONTRADICTS' | 'PARTIALLY_SUPPORTS' | 'IRRELEVANT';
  isIndependent?: boolean;
}

export interface ClaimItem {
  id: string;
  claim: string;
  importance?: ClaimImportance;
  verdict: ClaimVerdict;
  evidenceType?: EvidenceType;
  explanation: string;
  evidence: string;
  sourceIds: string[];
  confidence: number;
  entities?: string[];
  dates?: string[];
  numbers?: string[];
}

export interface MisleadingReason {
  id: string;
  type: string;
  description: string;
}

export interface TimelineEvent {
  dateOrYear: string;
  title: string;
  description: string;
  type: 'origin' | 'research' | 'viral' | 'current';
}

export interface DetectionMeasurements {
  factualIntegrityScore: number; // 0-100
  sourceQualityScore: number; // 0-100
  domainReputationScore: number; // 0-100
  crossVerificationScore: number; // 0-100
  neutralityScore: number; // 0-100
  sensationalismScore: number; // 0-100
  evidenceDirectnessScore: number; // 0-100
}

export interface CorroborationDetails {
  isMultiSource: boolean;
  sourceCount: number;
  publisherNames: string[];
  consensusStatus: 'FULL_AGREEMENT' | 'PARTIAL_AGREEMENT' | 'DISAGREEMENT' | 'SINGLE_SOURCE';
  consensusSummary: string;
}

export interface RiskMetrics {
  sensationalismLevel: 'Low' | 'Moderate' | 'High' | 'Severe';
  manipulationType: 'None Detected' | 'Emotional Clickbait' | 'Phishing / Urgent' | 'Conspiracy Framing' | 'Impersonation' | 'Exaggeration';
  domainTrust: 'Verified Official (.gov/.edu)' | 'High Authority Wire' | 'Tier-1 Verified Press' | 'Standard Publication' | 'Unverified / Suspicious' | 'Direct Text Claim';
  topicCategory: 'Health & Medicine' | 'Science & Space' | 'Government & Policy' | 'Finance & Cyber' | 'Mathematics & Logic' | 'General Knowledge' | 'National News' | 'Sports & Culture' | 'Economy & Business';
}

export interface FactCheckDebugInfo {
  claimsExtractedCount: number;
  highImportanceCount: number;
  mediumImportanceCount: number;
  lowImportanceCount: number;
  sourcesFoundCount: number;
  independentSourcesCount: number;
  authoritativeSourcesCount: number;
  directConfirmationsCount: number;
  partialConfirmationsCount: number;
  contradictionsCount: number;
  unverifiedCount: number;
  weightedTruthScore: number;
  calculatedConfidence: number;
  evidenceStrengthRating: EvidenceStrength;
  overridesApplied: string[];
  decisionExplanation: string;
}

export interface NewsSummary {
  headline: string;
  briefExplanation: string;
  overview: string;
  detailedNewsStory?: string;
  keyTakeaways: string[];
  factualTruthStatus: string;
  verdictTone: 'positive' | 'warning' | 'negative' | 'neutral';
  coreContext: string;
  readerRecommendation?: string;
  sourceAttribution?: string;
}

export interface FactCheckResult {
  id: string;
  originalHeadline: string;
  originalText: string;
  sourceUrl?: string;
  sourceUrls?: string[];
  dateChecked: string;
  verdict: VerdictType;
  confidence: number;
  summary: string;
  newsSummary?: NewsSummary;
  mainProblem: string;
  whatIsActuallyKnown: string;
  evidenceStrength: EvidenceStrength;
  sourcesCheckedCount: number;
  claims: ClaimItem[];
  misleadingReasons: MisleadingReason[];
  correctedNews: string;
  sources: EvidenceSource[];
  uncertainties: string[];
  timeline: TimelineEvent[];
  demoBadge?: boolean;
  riskMetrics?: RiskMetrics;
  debugInfo?: FactCheckDebugInfo;
  corroborationDetails?: CorroborationDetails;
  detectionMeasurements?: DetectionMeasurements;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  sourcesUsed?: string[];
  suggestedQuestions?: string[];
}

export type ViewMode = 'home' | 'fact-check' | 'results' | 'history' | 'dashboard' | 'how-it-works' | 'sources' | 'test-suite';
