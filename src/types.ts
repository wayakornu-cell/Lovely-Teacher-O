export type GameMode = 'matching' | 'quiz' | 'fill-in-blanks' | 'menu' | 'leaderboard' | 'admin';

export interface Student {
  id: string;
  name?: string;
  score: number;
}

export interface MatchingItem {
  id: string;
  type: 'image' | 'text';
  content: string;
  pairId: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  hint: string;
}

export interface FillInBlanksQuestion {
  id: string;
  sentence: string; // e.g. "The [blank] is the heart of the engine."
  answer: string;
  hint: string;
}

export interface LeaderboardEntry {
  studentId: string;
  score: number;
  timestamp: number;
}
