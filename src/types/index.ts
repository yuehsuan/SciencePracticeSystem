import { ReactNode } from 'react';

/**
 * Question structure matching the provided data format
 */
export interface Question {
  q: string;           // Question text
  options: string[];   // Options with (A), (B), (C), (D) prefix
  ans: string;         // Correct answer: "A" | "B" | "C" | "D"
  note: string;        // Explanation note
}

/**
 * Quiz data structure: moduleId as key
 */
export type QuizData = Record<number, Question[]>;

/**
 * Content item in module
 */
export interface ContentItem {
  label: string;       // Label/title
  value: string;       // Main content
  note: string;        // Additional note
}

/**
 * Module/Unit structure
 */
export interface Module {
  id: number;
  title: string;
  icon: ReactNode;
  color: string;       // TailwindCSS color classes
  content: ContentItem[];
  proTip: string;      // Pro tip for this module
}

/**
 * Answer state for a single question
 */
export interface AnswerState {
  questionIndex: number;
  userAnswer: string | null;     // "A" | "B" | "C" | "D" | null
  isCorrect: boolean | null;     // null before submission
  hasSubmitted: boolean;
}

/**
 * Progress data stored in localStorage
 */
export interface QuizProgress {
  [moduleId: number]: {
    answers: AnswerState[];
    lastUpdated: string;         // ISO timestamp
  };
}

/**
 * View mode type
 */
export type ViewMode = 'concept' | 'quiz';
