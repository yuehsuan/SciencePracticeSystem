import { Module } from '@/types';

interface UnitListProps {
  modules: Module[];
  selectedModuleId: number;
  onSelectModule: (moduleId: number) => void;
}

export default function UnitList({ modules, selectedModuleId, onSelectModule }: UnitListProps) {
  return (
    <div className="w-full md:w-64 flex-shrink-0">
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <h2 className="font-bold text-gray-900">單元選擇</h2>
        </div>
        <div className="divide-y divide-gray-100 max-h-[calc(100vh-240px)] md:max-h-[calc(100vh-160px)] overflow-y-auto">
          {modules.map((module) => (
            <button
              key={module.id}
              onClick={() => onSelectModule(module.id)}
              className={`w-full p-4 text-left flex items-center gap-3 transition-colors ${
                selectedModuleId === module.id
                  ? 'bg-primary-50 border-l-4 border-primary-600'
                  : 'hover:bg-gray-50 border-l-4 border-transparent'
              }`}
            >
              <div className={`p-3 rounded-lg ${module.color} text-white flex-shrink-0 shadow-sm`}>
                {module.icon}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className={`font-medium text-sm ${
                  selectedModuleId === module.id ? 'text-primary-900' : 'text-gray-900'
                }`}>
                  {module.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
