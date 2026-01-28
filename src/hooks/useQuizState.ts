import { useState, useEffect, useCallback } from 'react';
import { AnswerState } from '@/types';
import { getModuleProgress, saveModuleProgress, resetModuleProgress } from '@/utils/localStorage';

interface UseQuizStateReturn {
  currentIndex: number;
  answers: AnswerState[];
  userAnswer: string | null;
  isCorrect: boolean | null;
  hasSubmitted: boolean;
  answeredCount: number;
  correctCount: number;
  selectAnswer: (answer: string) => void;
  submitAnswer: (correctAnswer: string) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  jumpToQuestion: (index: number) => void;
  resetModule: () => void;
  setCurrentIndex: (index: number) => void;
}

/**
 * Custom hook for managing quiz state with localStorage persistence
 */
export const useQuizState = (moduleId: number, totalQuestions: number): UseQuizStateReturn => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerState[]>([]);

  // Initialize answers array from localStorage or create new
  useEffect(() => {
    const savedAnswers = getModuleProgress(moduleId);
    
    if (savedAnswers && savedAnswers.length === totalQuestions) {
      setAnswers(savedAnswers);
    } else {
      // Initialize empty answers
      const initialAnswers: AnswerState[] = Array.from({ length: totalQuestions }, (_, i) => ({
        questionIndex: i,
        userAnswer: null,
        isCorrect: null,
        hasSubmitted: false,
      }));
      setAnswers(initialAnswers);
    }
  }, [moduleId, totalQuestions]);

  // Save answers to localStorage whenever they change
  useEffect(() => {
    if (answers.length > 0) {
      saveModuleProgress(moduleId, answers);
    }
  }, [answers, moduleId]);

  // Get current answer state
  const currentAnswer = answers[currentIndex] || {
    questionIndex: currentIndex,
    userAnswer: null,
    isCorrect: null,
    hasSubmitted: false,
  };

  // Select an answer (before submission)
  const selectAnswer = useCallback((answer: string) => {
    setAnswers(prev => {
      const newAnswers = [...prev];
      newAnswers[currentIndex] = {
        ...newAnswers[currentIndex],
        userAnswer: answer,
      };
      return newAnswers;
    });
  }, [currentIndex]);

  // Submit answer and check correctness
  const submitAnswer = useCallback((correctAnswer: string) => {
    setAnswers(prev => {
      const newAnswers = [...prev];
      const current = newAnswers[currentIndex];
      newAnswers[currentIndex] = {
        ...current,
        isCorrect: current.userAnswer === correctAnswer,
        hasSubmitted: true,
      };
      return newAnswers;
    });
  }, [currentIndex]);

  // Navigate to next question
  const nextQuestion = useCallback(() => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex, totalQuestions]);

  // Navigate to previous question
  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  // Jump to specific question
  const jumpToQuestion = useCallback((index: number) => {
    if (index >= 0 && index < totalQuestions) {
      setCurrentIndex(index);
    }
  }, [totalQuestions]);

  // Reset all answers for this module
  const resetModule = useCallback(() => {
    const initialAnswers: AnswerState[] = Array.from({ length: totalQuestions }, (_, i) => ({
      questionIndex: i,
      userAnswer: null,
      isCorrect: null,
      hasSubmitted: false,
    }));
    setAnswers(initialAnswers);
    setCurrentIndex(0);
    resetModuleProgress(moduleId);
  }, [moduleId, totalQuestions]);

  // Calculate statistics
  const answeredCount = answers.filter(a => a.hasSubmitted).length;
  const correctCount = answers.filter(a => a.isCorrect === true).length;

  return {
    currentIndex,
    answers,
    userAnswer: currentAnswer.userAnswer,
    isCorrect: currentAnswer.isCorrect,
    hasSubmitted: currentAnswer.hasSubmitted,
    answeredCount,
    correctCount,
    selectAnswer,
    submitAnswer,
    nextQuestion,
    prevQuestion,
    jumpToQuestion,
    resetModule,
    setCurrentIndex,
  };
};
