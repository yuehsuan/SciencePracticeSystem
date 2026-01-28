import { Module, Question } from '@/types';
import { useQuizState } from '@/hooks/useQuizState';
import QuestionCard from './QuestionCard';
import ProgressSummary from './ProgressSummary';
import JumpToQuestion from './JumpToQuestion';
import { ArrowLeft, RotateCcw } from 'lucide-react';

interface QuizPanelProps {
  module: Module;
  questions: Question[];
  onBackToConcept: () => void;
}

export default function QuizPanel({ module, questions, onBackToConcept }: QuizPanelProps) {
  const {
    currentIndex,
    answers,
    userAnswer,
    isCorrect,
    hasSubmitted,
    answeredCount,
    correctCount,
    selectAnswer,
    submitAnswer,
    nextQuestion,
    prevQuestion,
    jumpToQuestion,
    resetModule,
  } = useQuizState(module.id, questions.length);

  const currentQuestion = questions[currentIndex];

  const handleSubmit = () => {
    if (!hasSubmitted) {
      submitAnswer(currentQuestion.ans);
    }
  };

  const handleReset = () => {
    if (confirm('確定要重置本單元的所有作答紀錄嗎？')) {
      resetModule();
    }
  };

  const handleNextOrComplete = () => {
    if (currentIndex === questions.length - 1) {
      // Last question - show completion message and options
      const allAnswered = answeredCount === questions.length;
      const message = allAnswered 
        ? `恭喜完成！\n\n總題數：${questions.length}\n答對：${correctCount}\n正確率：${Math.round((correctCount / questions.length) * 100)}%\n\n要重新開始練習嗎？`
        : `您已到達最後一題！\n\n目前進度：${answeredCount}/${questions.length}\n答對：${correctCount}\n\n要回到第一題繼續練習嗎？`;
      
      if (confirm(message)) {
        jumpToQuestion(0);
      }
    } else {
      nextQuestion();
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <div className={`${module.color} rounded-lg p-6 text-white shadow-md`}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-lg">
              {module.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{module.title}</h2>
              <p className="text-sm opacity-90 mt-1">
                題庫練習 (第 {currentIndex + 1} 題)
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg font-medium transition-colors"
              title="重置本單元"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">重置</span>
            </button>
            <button
              onClick={onBackToConcept}
              className="flex items-center gap-2 bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              返回觀念
            </button>
          </div>
        </div>
      </div>

      {/* Progress Summary */}
      <ProgressSummary
        currentIndex={currentIndex}
        totalQuestions={questions.length}
        answeredCount={answeredCount}
        correctCount={correctCount}
      />

      {/* Jump to Question */}
      <JumpToQuestion
        totalQuestions={questions.length}
        currentIndex={currentIndex}
        answers={answers}
        onJumpTo={jumpToQuestion}
      />

      {/* Question Card */}
      <QuestionCard
        question={currentQuestion}
        questionNumber={currentIndex + 1}
        totalQuestions={questions.length}
        userAnswer={userAnswer}
        isCorrect={isCorrect}
        hasSubmitted={hasSubmitted}
        onSelectAnswer={selectAnswer}
        onSubmit={handleSubmit}
        onNext={handleNextOrComplete}
        onPrev={prevQuestion}
        canGoNext={currentIndex < questions.length - 1}
        canGoPrev={currentIndex > 0}
      />
    </div>
  );
}
