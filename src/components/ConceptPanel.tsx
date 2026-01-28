import { useState } from 'react';
import { Module } from '@/types';
import { Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

interface ConceptPanelProps {
  module: Module;
  onStartQuiz: () => void;
}

export default function ConceptPanel({ module, onStartQuiz }: ConceptPanelProps) {
  const [expandedNotes, setExpandedNotes] = useState<Set<number>>(new Set());

  const toggleNote = (index: number) => {
    setExpandedNotes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <div className="space-y-4">
      {/* Header Card */}
      <div className={`${module.color} rounded-lg p-6 text-white shadow-md`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-3 rounded-lg">
              {module.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{module.title}</h2>
              <p className="text-sm opacity-90 mt-1">複習重點觀念</p>
            </div>
          </div>
          <button
            onClick={onStartQuiz}
            className="bg-white text-gray-900 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors shadow-md"
          >
            進入題庫練習
          </button>
        </div>
      </div>

      {/* Content Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {module.content.map((item, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="space-y-2">
              <div className="text-xs font-medium text-gray-500 uppercase">
                {item.label}
              </div>
              <div className="text-lg font-bold text-gray-900">
                {item.value}
              </div>
              
              {/* AI Explanation Toggle */}
              <button
                onClick={() => toggleNote(index)}
                className="flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>AI解釋生成</span>
                {expandedNotes.has(index) ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {/* Expanded Note */}
              {expandedNotes.has(index) && (
                <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {item.note}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Pro Tip Card */}
      <div className="bg-gray-900 text-white rounded-lg p-5 shadow-md">
        <div className="flex items-start gap-3">
          <div className="bg-yellow-400 p-2 rounded-lg flex-shrink-0">
            <Sparkles className="w-5 h-5 text-gray-900" />
          </div>
          <div>
            <h3 className="font-bold text-yellow-400 mb-1">記憶技巧提醒</h3>
            <p className="text-gray-200 leading-relaxed">
              {module.proTip}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
