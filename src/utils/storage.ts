import type { AppState, WordProgress, QuizResult, DailyQuest, UserStats } from '../types';
import { defaultVocabulary } from '../data/vocabulary';

const STORAGE_KEY = 'buzz-vocab-state';

const defaultProgress: Record<string, WordProgress> = {};
defaultVocabulary.forEach((word) => {
  defaultProgress[word.id] = {
    id: word.id,
    status: 'new',
    correctCount: 0,
    incorrectCount: 0,
    lastReviewed: null,
    isFavorite: false,
  };
});

const defaultStats: UserStats = {
  totalLearned: 0,
  totalQuizzes: 0,
  correctAnswers: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  achievements: [],
};

const defaultDailyQuests: DailyQuest[] = [
  { id: 'q1', type: 'flashcard', description: 'Review 5 flashcards', target: 5, current: 0, completed: false },
  { id: 'q2', type: 'quiz', description: 'Answer 5 quiz questions', target: 5, current: 0, completed: false },
  { id: 'q3', type: 'typing', description: 'Complete 3 typing challenges', target: 3, current: 0, completed: false },
  { id: 'q4', type: 'match', description: 'Play 1 word match game', target: 1, current: 0, completed: false },
  { id: 'q5', type: 'favorite', description: 'Favorite 1 word', target: 1, current: 0, completed: false },
];

const defaultState: AppState = {
  vocabulary: defaultVocabulary,
  progress: defaultProgress,
  quizHistory: [],
  dailyQuests: defaultDailyQuests,
  stats: defaultStats,
  settings: {
    theme: 'light',
    language: 'en',
    dailyGoal: 10,
  },
};

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
}

export function loadState(): AppState {
  if (!isBrowser()) return defaultState;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultState;

    const parsed = JSON.parse(stored) as Partial<AppState>;
    return {
      ...defaultState,
      ...parsed,
      vocabulary: parsed.vocabulary && parsed.vocabulary.length > 0 ? parsed.vocabulary : defaultVocabulary,
      progress: parsed.progress || defaultProgress,
      dailyQuests: parsed.dailyQuests && parsed.dailyQuests.length > 0 ? parsed.dailyQuests : defaultDailyQuests,
      stats: parsed.stats || defaultStats,
      settings: parsed.settings || defaultState.settings,
    };
  } catch {
    return defaultState;
  }
}

export function saveState(state: AppState): void {
  if (!isBrowser()) return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('Failed to save state:', e);
  }
}

export function resetProgress(): void {
  if (!isBrowser()) return;

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.warn('Failed to reset progress:', e);
  }
}

export function updateWordProgress(state: AppState, wordId: string, updates: Partial<WordProgress>): AppState {
  const newProgress = { ...state.progress };
  newProgress[wordId] = { ...newProgress[wordId], ...updates };
  return { ...state, progress: newProgress };
}

export function addQuizResult(state: AppState, result: QuizResult): AppState {
  return {
    ...state,
    quizHistory: [...state.quizHistory.slice(-99), result],
    stats: {
      ...state.stats,
      totalQuizzes: state.stats.totalQuizzes + 1,
      correctAnswers: result.correct ? state.stats.correctAnswers + 1 : state.stats.correctAnswers,
    },
  };
}

export function updateDailyQuest(state: AppState, questId: string, current: number): AppState {
  const newQuests = state.dailyQuests.map((q) => {
    if (q.id !== questId) return q;
    const completed = current >= q.target;
    return { ...q, current, completed };
  });

  const allCompleted = newQuests.every((q) => q.completed);
  if (allCompleted && state.stats.lastActiveDate !== getTodayStr()) {
    return {
      ...state,
      dailyQuests: newQuests,
      stats: {
        ...state.stats,
        currentStreak: state.stats.currentStreak + 1,
        longestStreak: Math.max(state.stats.longestStreak, state.stats.currentStreak + 1),
        lastActiveDate: getTodayStr(),
      },
    };
  }

  return { ...state, dailyQuests: newQuests };
}

export function resetDailyQuests(state: AppState): AppState {
  return {
    ...state,
    dailyQuests: defaultDailyQuests.map((q) => ({ ...q })),
  };
}

function getTodayStr(): string {
  return new Date().toISOString().split('T')[0];
}

export function checkAndResetDaily(state: AppState): AppState {
  const today = getTodayStr();
  if (state.stats.lastActiveDate !== today) {
    return resetDailyQuests(state);
  }
  return state;
}

export function toggleFavorite(state: AppState, wordId: string): AppState {
  const newProgress = { ...state.progress };
  const current = newProgress[wordId]?.isFavorite || false;
  newProgress[wordId] = { ...newProgress[wordId], isFavorite: !current };

  const favQuest = state.dailyQuests.find((q) => q.type === 'favorite');
  if (favQuest && !current) {
    return updateDailyQuest({ ...state, progress: newProgress }, favQuest.id, favQuest.current + 1);
  }

  return { ...state, progress: newProgress };
}

export function updateTheme(state: AppState, theme: 'light' | 'dark'): AppState {
  return { ...state, settings: { ...state.settings, theme } };
}

export function updateLanguage(state: AppState, language: 'en' | 'zh'): AppState {
  return { ...state, settings: { ...state.settings, language } };
}