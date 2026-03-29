import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { storiesPool, easyStories, mediumStories, hardStories } from '../data/stories';
import { generateStory } from '../services/storyGenerator';
import { TStory } from '../types';
import { GameCard } from '../components/GameCard';

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function Home() {
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(false);
  const [difficulty, setDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRefreshKey(k => k + 1);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const shuffledAllStories = useMemo(() => 
    shuffleArray(storiesPool).slice(0, 6), 
  [refreshKey]);

  const shuffledEasyStories = useMemo(() => 
    shuffleArray(easyStories), 
  [refreshKey]);

  const shuffledMediumStories = useMemo(() => 
    shuffleArray(mediumStories), 
  [refreshKey]);

  const shuffledHardStories = useMemo(() => 
    shuffleArray(hardStories), 
  [refreshKey]);

  const filteredStories = useMemo(() => {
    switch (difficulty) {
      case 'easy':
        return shuffledEasyStories;
      case 'medium':
        return shuffledMediumStories;
      case 'hard':
        return shuffledHardStories;
      default:
        return shuffledAllStories;
    }
  }, [difficulty, shuffledAllStories, shuffledEasyStories, shuffledMediumStories, shuffledHardStories]);

  const handleStartGame = (story: TStory) => {
    navigate(`/game/${story.id}`, { state: { story } });
  };

  const handleGenerateNew = async () => {
    setIsGenerating(true);
    try {
      const newStory = await generateStory();
      navigate(`/game/${newStory.id}`, { state: { story: newStory } });
    } catch (error) {
      console.error('生成失败:', error);
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800">
      <header className="bg-slate-800/80 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 sm:py-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-400 text-center">
            🐢 AI 海龟汤
          </h1>
          <p className="text-slate-400 text-center mt-2 text-sm sm:text-base">
            通过提问找出故事的真相
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 sm:py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setDifficulty('all')}
              className={`px-3 py-2 sm:px-4 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                difficulty === 'all'
                  ? 'bg-amber-500 text-slate-900'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600 active:scale-95'
              }`}
            >
              全部
            </button>
            <button
              onClick={() => setDifficulty('easy')}
              className={`px-3 py-2 sm:px-4 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                difficulty === 'easy'
                  ? 'bg-green-500 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600 active:scale-95'
              }`}
            >
              🌱 简单 ({easyStories.length})
            </button>
            <button
              onClick={() => setDifficulty('medium')}
              className={`px-3 py-2 sm:px-4 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                difficulty === 'medium'
                  ? 'bg-yellow-500 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600 active:scale-95'
              }`}
            >
              🔥 中等 ({mediumStories.length})
            </button>
            <button
              onClick={() => setDifficulty('hard')}
              className={`px-3 py-2 sm:px-4 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                difficulty === 'hard'
                  ? 'bg-red-500 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600 active:scale-95'
              }`}
            >
              💀 困难 ({hardStories.length})
            </button>
          </div>
          
          <button
            onClick={handleGenerateNew}
            disabled={isGenerating}
            className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:from-slate-600 disabled:to-slate-600 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100 flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30"
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>生成中...</span>
              </>
            ) : (
              <>
                <span className="text-lg">🎲</span>
                <span>AI生成新题</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStories.map((story, index) => (
            <GameCard
              key={story.id}
              story={story}
              onClick={() => handleStartGame(story)}
              index={index}
            />
          ))}
        </div>

        <div className="mt-12 text-center px-4">
          <div className="inline-block bg-slate-800/30 rounded-xl p-6 border border-slate-700/50 max-w-md mx-auto">
            <h3 className="text-lg font-semibold text-slate-300 mb-3">🎯 游戏规则</h3>
            <div className="text-slate-400 text-sm space-y-2 text-left">
              <p>1. 阅读汤面，思考故事背后的真相</p>
              <p>2. 通过提问获取线索（是/否/无关）</p>
              <p>3. 在10次提问内找出真相</p>
              <p>4. 也可以随时查看汤底揭晓答案</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-slate-800/50 border-t border-slate-700 py-6 mt-8">
        <p className="text-center text-slate-500 text-sm">
          🐢 AI 海龟汤 · 推理有边界，想象无极限
        </p>
      </footer>
    </div>
  );
}