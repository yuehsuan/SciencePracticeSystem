import { QuizProgress, AnswerState } from '@/types';

const STORAGE_KEY = 'nature-quiz-progress';

/**
 * Load quiz progress from localStorage
 */
export const loadProgress = (): QuizProgress => {
  if (typeof window === 'undefined') return {};
  
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Failed to load progress:', error);
    return {};
  }
};

/**
 * Save quiz progress to localStorage
 */
export const saveProgress = (progress: QuizProgress): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Failed to save progress:', error);
  }
};

/**
 * Get progress for a specific module
 */
export const getModuleProgress = (moduleId: number): AnswerState[] | null => {
  const progress = loadProgress();
  return progress[moduleId]?.answers || null;
};

/**
 * Save progress for a specific module
 */
export const saveModuleProgress = (moduleId: number, answers: AnswerState[]): void => {
  const progress = loadProgress();
  progress[moduleId] = {
    answers,
    lastUpdated: new Date().toISOString(),
  };
  saveProgress(progress);
};

/**
 * Reset progress for a specific module
 */
export const resetModuleProgress = (moduleId: number): void => {
  const progress = loadProgress();
  delete progress[moduleId];
  saveProgress(progress);
};

/**
 * Clear all progress data
 */
export const clearAllProgress = (): void => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear progress:', error);
  }
};
