import { TStory } from '../types';

interface StoryRevealProps {
  story: TStory;
  onClose?: () => void;
}

export function StoryReveal({ story }: StoryRevealProps) {
  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700 p-8">
      <h2 className="text-2xl font-bold text-amber-400 mb-6 text-center">
        🔮 真相揭晓
      </h2>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-300 mb-2">汤面</h3>
        <p className="text-slate-400 leading-relaxed bg-slate-700/50 p-4 rounded-lg">
          {story.surface}
        </p>
      </div>
      <div>
        <h3 className="text-lg font-semibold text-amber-400 mb-2">汤底</h3>
        <p className="text-white leading-relaxed bg-amber-500/10 p-4 rounded-lg border border-amber-500/30">
          {story.bottom}
        </p>
      </div>
    </div>
  );
}