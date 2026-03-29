import { TStory } from '../types';

interface StatusBarProps {
  story: TStory;
  questionCount: number;
  onBack: () => void;
}

export function StatusBar({ story, questionCount, onBack }: StatusBarProps) {
  const difficultyColors = {
    easy: 'bg-green-500',
    medium: 'bg-yellow-500',
    hard: 'bg-red-500'
  };

  const difficultyLabels = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  };

  return (
    <div className="bg-slate-800/90 backdrop-blur-sm border-b border-slate-700 px-4 py-3 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors duration-200 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform duration-200">←</span>
          <span className="text-sm sm:text-base">返回</span>
        </button>
        
        <div className="flex items-center gap-3">
          <h1 className="text-white font-bold text-sm sm:text-base truncate max-w-[120px] sm:max-w-none">
            {story.title}
          </h1>
          <span className={`w-2 h-2 rounded-full ${difficultyColors[story.difficulty]} animate-pulse`}></span>
          <span className="text-xs text-slate-400 hidden sm:inline">
            {difficultyLabels[story.difficulty]}
          </span>
        </div>
        
        <div className="flex items-center gap-2 text-sm">
          <span className="text-slate-400 hidden sm:inline">问题数</span>
          <span className="bg-amber-500/20 text-amber-400 px-2 py-1 rounded-full font-bold min-w-[32px] text-center">
            {questionCount}
          </span>
        </div>
      </div>
    </div>
  );
}