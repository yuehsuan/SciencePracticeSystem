import { Question } from '@/types';
import { CheckCircle2, XCircle, ChevronLeft, ChevronRight } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  userAnswer: string | null;
  isCorrect: boolean | null;
  hasSubmitted: boolean;
  onSelectAnswer: (answer: string) => void;
  onSubmit: () => void;
  onNext: () => void;
  onPrev: () => void;
  canGoNext: boolean;
  canGoPrev: boolean;
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  userAnswer,
  isCorrect,
  hasSubmitted,
  onSelectAnswer,
  onSubmit,
  onNext,
  onPrev,
  canGoNext,
  canGoPrev,
}: QuestionCardProps) {
  const extractOptionLetter = (option: string): string => {
    const match = option.match(/^\(([A-D])\)/);
    return match ? match[1] : '';
  };

  const getOptionClass = (option: string) => {
    const letter = extractOptionLetter(option);
    const isSelected = userAnswer === letter;
    const isCorrectAnswer = question.ans === letter;

    let baseClass = 'w-full p-4 text-left rounded-lg border-2 transition-all ';

    if (hasSubmitted) {
      if (isCorrectAnswer) {
        return baseClass + 'border-green-500 bg-green-50 text-green-900 font-medium';
      }
      if (isSelected && !isCorrectAnswer) {
        return baseClass + 'border-red-500 bg-red-50 text-red-900';
      }
      return baseClass + 'border-gray-200 bg-gray-50 text-gray-600';
    }

    if (isSelected) {
      return baseClass + 'border-primary-600 bg-primary-50 text-primary-900 font-medium';
    }

    return baseClass + 'border-gray-200 hover:border-primary-400 hover:bg-primary-50/50';
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      {/* Question Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-start gap-3">
          <div className="bg-primary-600 text-white px-3 py-1 rounded-lg font-bold text-sm flex-shrink-0">
            Q{questionNumber}
          </div>
          <p className="text-lg font-medium text-gray-900 leading-relaxed flex-1">
            {question.q}
          </p>
        </div>
      </div>

      {/* Options */}
      <div className="p-6 space-y-3">
        {question.options.map((option) => {
          const letter = extractOptionLetter(option);
          return (
            <button
              key={letter}
              onClick={() => !hasSubmitted && onSelectAnswer(letter)}
              className={getOptionClass(option)}
              disabled={hasSubmitted}
            >
              <div className="flex items-center gap-3">
                <div className="flex-1 text-base">
                  {option}
                </div>
                {hasSubmitted && question.ans === letter && (
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                )}
                {hasSubmitted && userAnswer === letter && userAnswer !== question.ans && (
                  <XCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Submit Button or Show Answer Button */}
      {!hasSubmitted && (
        <div className="px-6 pb-6">
          <button
            onClick={onSubmit}
            disabled={!userAnswer}
            className="w-full py-3 bg-primary-600 text-white font-medium rounded-lg hover:bg-primary-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            送出答案
          </button>
        </div>
      )}

      {/* Feedback Section */}
      {hasSubmitted && (
        <div className="px-6 pb-6 space-y-4">
          {/* Result Badge */}
          <div className={`p-4 rounded-lg ${
            isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <span className="font-bold text-green-900">答對了！</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-red-600" />
                  <span className="font-bold text-red-900">答錯了</span>
                  <span className="text-sm text-red-700">
                    正確答案：({question.ans})
                  </span>
                </>
              )}
            </div>
            <div className="text-sm text-gray-700 leading-relaxed">
              <span className="font-medium">解析：</span>
              {question.note}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onPrev}
              disabled={!canGoPrev}
              className="flex-1 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ChevronLeft className="w-5 h-5" />
              上一題
            </button>
            {questionNumber < totalQuestions ? (
              <button
                onClick={onNext}
                disabled={!canGoNext}
                className="flex-1 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                下一題
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={onNext}
                className="flex-1 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                完成練習
              </button>
            )}
          </div>
        </div>
      )}

      {/* Direct Show Answer Button (before submission) */}
      {!hasSubmitted && (
        <div className="px-6 pb-6">
          <button
            onClick={onSubmit}
            className="w-full py-2 border-2 border-dashed border-gray-300 text-gray-600 rounded-lg hover:border-gray-400 hover:text-gray-700 transition-colors text-sm"
          >
            直接顯示正確答案
          </button>
        </div>
      )}
    </div>
  );
}
