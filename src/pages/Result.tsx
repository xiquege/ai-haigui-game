import { useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { storiesPool } from '../data/stories';
import { TStory } from '../types';

export function Result() {
  const { storyId } = useParams<{ storyId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const resultType = queryParams.get('result') as 'solved' | 'revealed' | 'gave_up';

  const story: TStory | null = (location.state as { story?: TStory })?.story || null;

  const finalStory = story || storiesPool.find((s: TStory) => s.id === storyId) || null;

  useEffect(() => {
    if (!finalStory) {
      navigate('/');
    }
  }, [finalStory, navigate]);

  if (!finalStory) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-slate-400 animate-pulse">加载中...</div>
      </div>
    );
  }

  const getResultInfo = () => {
    switch (resultType) {
      case 'solved':
        return {
          emoji: '🎉',
          title: '恭喜你猜对了！',
          color: 'text-green-400'
        };
      case 'revealed':
        return {
          emoji: '📖',
          title: '你查看了汤底',
          color: 'text-amber-400'
        };
      case 'gave_up':
        return {
          emoji: '😅',
          title: '下次再接再厉！',
          color: 'text-red-400'
        };
      default:
        return {
          emoji: '📖',
          title: '游戏结束',
          color: 'text-slate-400'
        };
    }
  };

  const result = getResultInfo();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8 animate-fade-in">
            <div className="text-6xl mb-4">{result.emoji}</div>
            <h1 className={`text-2xl font-bold ${result.color} mb-2`}>
              {result.title}
            </h1>
            <p className="text-slate-400">题目：{finalStory.title}</p>
          </div>

          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 mb-6">
            <h2 className="text-sm text-slate-400 mb-2">汤面</h2>
            <p className="text-white text-lg mb-6">{finalStory.surface}</p>
            
            <div className="border-t border-slate-700 pt-4">
              <h2 className="text-sm text-slate-400 mb-2">汤底</h2>
              <p className="text-amber-400 text-lg font-medium">{finalStory.bottom}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => navigate('/')}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 rounded-xl transition-all duration-200 active:scale-[0.98]"
            >
              再玩一次
            </button>
            <button
              onClick={() => navigate(`/?refresh=${Date.now()}`)}
              className="w-full bg-slate-700 hover:bg-slate-600 text-white font-medium py-3 rounded-xl transition-all duration-200 active:scale-[0.98]"
            >
              返回首页
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}