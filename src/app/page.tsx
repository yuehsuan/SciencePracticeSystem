'use client';

import { useState } from 'react';
import { ViewMode } from '@/types';
import { modules } from '@/data/modules';
import { quizData } from '@/data/quizData';
import Header from '@/components/Header';
import UnitList from '@/components/UnitList';
import ConceptPanel from '@/components/ConceptPanel';
import QuizPanel from '@/components/QuizPanel';

export default function HomePage() {
  const [selectedModuleId, setSelectedModuleId] = useState<number>(0);
  const [viewMode, setViewMode] = useState<ViewMode>('concept');

  const selectedModule = modules.find(m => m.id === selectedModuleId) || modules[0];
  const selectedQuestions = quizData[selectedModuleId] || [];

  const handleStartQuiz = () => {
    setViewMode('quiz');
  };

  const handleBackToConcept = () => {
    setViewMode('concept');
  };

  const handleSelectModule = (moduleId: number) => {
    setSelectedModuleId(moduleId);
    setViewMode('concept'); // Reset to concept view when changing module
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Header */}
      <Header />

      {/* Main Content - with top padding for fixed header */}
      <main className="pt-24 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Layout: Mobile (stack) / Desktop (side-by-side) */}
          <div className="flex flex-col md:flex-row gap-6">
            {/* Left Sidebar - Unit List */}
            <UnitList
              modules={modules}
              selectedModuleId={selectedModuleId}
              onSelectModule={handleSelectModule}
            />

            {/* Right Content Area */}
            <div className="flex-1 min-w-0">
              {viewMode === 'concept' ? (
                <ConceptPanel
                  module={selectedModule}
                  onStartQuiz={handleStartQuiz}
                />
              ) : (
                <QuizPanel
                  module={selectedModule}
                  questions={selectedQuestions}
                  onBackToConcept={handleBackToConcept}
                />
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} 菁準自然題庫系統 | 202 題互動挑戰地圖</p>
        </div>
      </footer>
    </div>
  );
}
