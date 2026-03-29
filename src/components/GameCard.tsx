import { TStory } from '../types';

interface GameCardProps {
  story: TStory;
  onClick: () => void;
  index: number;
}

export function GameCard({ story, onClick, index }: GameCardProps) {
  const difficultyColors = {
    easy: 'from-green-500 to-green-600',
    medium: 'from-yellow-500 to-yellow-600',
    hard: 'from-red-500 to-red-600'
  };

  const difficultyLabels = {
    easy: '🌱 简单',
    medium: '🔥 中等',
    hard: '💀 困难'
  };

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer bg-slate-800/80 hover:bg-slate-800 rounded-xl p-4 sm:p-5 border border-slate-700/50 hover:border-amber-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10 hover:scale-[1.02] active:scale-[0.98] animate-fade-in"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1">
          {story.title}
        </h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${difficultyColors[story.difficulty]} text-white flex-shrink-0 ml-2`}>
          {difficultyLabels[story.difficulty]}
        </span>
      </div>
      
      <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 group-hover:text-slate-300 transition-colors">
        {story.surface}
      </p>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-500 text-xs">
          <span>点击开始</span>
          <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-700 group-hover:bg-amber-500/20 flex items-center justify-center transition-colors duration-300">
          <span className="text-slate-400 group-hover:text-amber-400 transition-colors">▶</span>
        </div>
      </div>
    </div>
  );
}