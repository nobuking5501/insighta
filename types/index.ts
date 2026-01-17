import { Category } from '@/data/questions';

export interface SurveyAnswer {
  questionId: string;
  value: number; // 1-5 or 0/1 for yes/no
}

export interface SurveyResponse {
  id: string;
  userId: string;
  answers: SurveyAnswer[];
  createdAt: Date;
  totalScore: number;
  categoryScores: CategoryScores;
}

export interface CategoryScores {
  marketing: number;
  operations: number;
  revenue: number;
  decision: number;
}

export interface ScoreLevel {
  level: 'critical' | 'warning' | 'good';
  label: string;
  color: string;
  emoji: string;
}

export interface CategoryResult {
  category: Category;
  score: number;
  level: ScoreLevel;
  description: string;
  problems: string[];
  actions: Action[];
}

export interface Action {
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  costLevel: 'free' | 'low' | 'medium';
  timeframe: string;
}

export interface DiagnosisResult {
  id: string;
  totalScore: number;
  totalLevel: ScoreLevel;
  categoryResults: CategoryResult[];
  topIssues: CategoryResult[];
  aiInsight?: string;
  createdAt: Date;
}
