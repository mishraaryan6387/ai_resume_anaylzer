export type PageId =
  | "home"
  | "upload"
  | "dashboard"
  | "history"
  | "pricing"
  | "settings"
  | "about";

export interface AnalysisResult {
  id: string;
  fileName: string;
  roleTitle: string;
  createdAt: string;
  matchScore: number;
  keywordsScore: number;
  clarityScore: number;
  impactScore: number;
  summary: string;
  matchingSkills: string[];
  missingSkills: string[];
  improvementSuggestion: string[];
  isDemo?: boolean;
}
