
export interface Question {
  id: number;
  text: string;
}

export interface DiagnosisResult {
  probability: number;
  summaryType: string;
  detailedAnalysis: string;
  haetalGuide: string;
}

export enum AppState {
  HOME = 'HOME',
  DIAGNOSING = 'DIAGNOSING',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT'
}
