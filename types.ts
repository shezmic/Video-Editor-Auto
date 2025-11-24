export enum AppView {
  DASHBOARD = 'DASHBOARD',
  NEW_PROJECT = 'NEW_PROJECT',
  SMART_ANALYZER = 'SMART_ANALYZER',
  SETTINGS = 'SETTINGS'
}

export enum EditStyle {
  TORSTEN = 'TORSTEN',
  TESS = 'TESS'
}

export interface ProcessingStats {
  videosProcessed: number;
  hoursSaved: number;
  moneySaved: number;
  avgRetentionLift: number;
}

export interface AnalysisResult {
  styleRecommendation: string;
  reasoning: string;
  keyPhrases: string[];
  bRollSuggestions: {
    keyword: string;
    description: string;
    timestamp: string;
  }[];
  statistics: {
    value: string;
    context: string;
  }[];
}

export interface TimelineSegment {
  id: string;
  type: 'video' | 'silence_cut' | 'b_roll' | 'graphic';
  start: number;
  duration: number;
  description?: string;
  track: 1 | 2 | 3; // 1: Main, 2: B-Roll, 3: Graphics
}
