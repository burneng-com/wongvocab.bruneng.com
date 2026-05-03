// Core vocabulary types
export interface Word {
  id: string;
  word: string;
  partOfSpeech: string;
  zhMeaning: string;
  englishDefinition: string;
  exampleSentence: string;
  exampleTranslation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
}

export interface WordProgress {
  id: string;
  status: 'new' | 'learning' | 'mastered';
  correctCount: number;
  incorrectCount: number;
  lastReviewed: string | null;
  isFavorite: boolean;
  streakDays?: number;
}

export interface QuizResult {
  wordId: string;
  correct: boolean;
  timestamp: string;
}

export interface DailyQuest {
  id: string;
  type: 'flashcard' | 'quiz' | 'typing' | 'match' | 'favorite';
  description: string;
  target: number;
  current: number;
  completed: boolean;
}

export interface UserStats {
  totalLearned: number;
  totalQuizzes: number;
  correctAnswers: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  achievements: string[];
}

export interface AppState {
  vocabulary: Word[];
  progress: Record<string, WordProgress>;
  quizHistory: QuizResult[];
  dailyQuests: DailyQuest[];
  stats: UserStats;
  settings: {
    theme: 'light' | 'dark';
    language: 'en' | 'zh';
    dailyGoal: number;
  };
}

export type LearningMode = 'home' | 'flashcard' | 'quiz' | 'typing' | 'match' | 'words' | 'stats';

export interface ChangelogEntry {
  version: string;
  date: string;
  changes: string[];
}