import { BookOpen } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-primary-600" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              自然202題：AI互動挑戰地圖
            </h1>
            <p className="text-sm text-gray-600">
              老師用題庫系統 | 快速選題即時解析
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
