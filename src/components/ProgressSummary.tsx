interface ProgressSummaryProps {
  currentIndex: number;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
}

export default function ProgressSummary({
  currentIndex,
  totalQuestions,
  answeredCount,
  correctCount,
}: ProgressSummaryProps) {
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-primary-600">
            {currentIndex + 1} / {totalQuestions}
          </div>
          <div className="text-xs text-gray-600 mt-1">目前題號</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-blue-600">
            {answeredCount}
          </div>
          <div className="text-xs text-gray-600 mt-1">已作答</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-green-600">
            {correctCount}
          </div>
          <div className="text-xs text-gray-600 mt-1">答對數</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-purple-600">
            {accuracy}%
          </div>
          <div className="text-xs text-gray-600 mt-1">正確率</div>
        </div>
      </div>
    </div>
  );
}
