export type PlayerRank = "Novato" | "Analista" | "Experto" | "Maestro Genette";

export interface Question {
  id: string;
  category: string;
  value: number;
  difficulty: number; // 1 to 5
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  conceptualCategory: 'narrador' | 'focalizacion' | 'niveles' | 'tiempo' | 'analisis';
}

export interface HistoryEntry {
  id: string;
  questionId: string;
  questionText: string;
  category: string;
  value: number;
  isCorrect: boolean;
  selectedAnswer: string;
  correctAnswer: string;
  explanation: string;
  timestamp: string;
  adaptiveAction: string; // e.g., "Mantuvo dificultad", "Incrementó dificultad (+100)", "Bajó dificultad (-100)"
  conceptualCategory: string;
}

export interface PlayerStats {
  score: number;
  streak: number;
  rank: PlayerRank;
  correctCount: number;
  wrongCount: number;
  answeredIds: string[];
  achievementsUnlocked: string[];
  adaptiveDifficultyLevel: number; // 1 (fácil) a 5 (experto)
  categoryStats: Record<string, { correct: number; total: number }>;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  condition: string;
  icon: string; // lucide icon name
  unlocked: boolean;
}
