import { AnswerState } from '@/types';

interface JumpToQuestionProps {
  totalQuestions: number;
  currentIndex: number;
  answers: AnswerState[];
  onJumpTo: (index: number) => void;
}

export default function JumpToQuestion({
  totalQuestions,
  currentIndex,
  answers,
  onJumpTo,
}: JumpToQuestionProps) {
  const getQuestionStatus = (index: number) => {
    const answer = answers[index];
    if (!answer || !answer.hasSubmitted) return 'unanswered';
    return answer.isCorrect ? 'correct' : 'incorrect';
  };

  const getButtonClass = (index: number) => {
    const status = getQuestionStatus(index);
    const isCurrent = index === currentIndex;

    let baseClass = 'w-10 h-10 rounded-lg font-medium transition-all ';

    if (isCurrent) {
      return baseClass + 'bg-primary-600 text-white ring-2 ring-primary-300';
    }

    switch (status) {
      case 'correct':
        return baseClass + 'bg-green-100 text-green-700 hover:bg-green-200';
      case 'incorrect':
        return baseClass + 'bg-red-100 text-red-700 hover:bg-red-200';
      default:
        return baseClass + 'bg-gray-100 text-gray-700 hover:bg-gray-200';
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-700">題號選擇</h3>
        <div className="flex gap-3 text-xs">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-green-500"></div>
            <span className="text-gray-600">答對</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-red-500"></div>
            <span className="text-gray-600">答錯</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-gray-300"></div>
            <span className="text-gray-600">未答</span>
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: totalQuestions }, (_, i) => (
          <button
            key={i}
            onClick={() => onJumpTo(i)}
            className={getButtonClass(i)}
            title={`第 ${i + 1} 題`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
