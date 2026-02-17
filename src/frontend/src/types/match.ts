// Match-related TypeScript interfaces
export interface MatchResult {
  resume_id: string;
  score: number;
  explanation: string;
}

export interface MatchResponse {
  matches: MatchResult[];
}
