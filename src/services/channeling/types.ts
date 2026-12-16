export interface ThoughtPattern {
  id: string;
  source: string;
  content: string;
  frequency: number;
  coherence: number;
  timestamp: number;
  connections: {
    type: string;
    strength: number;
    content: string;
  }[];
}

export interface InsightStream {
  status: string;
  coherence: number;
  frequency: number;
  patterns: ThoughtPattern[];
}

export interface ChannelingState {
  isChanneling: boolean;
  coherenceLevel: number;
  insightStream: ThoughtPattern[];
  activePatterns: Set<string>;
  frequency: number;
}
