import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { storiesPool } from '../data/stories';
import { TStory, TMessage } from '../types';
import { ChatBox } from '../components/ChatBox';
import { StatusBar } from '../components/StatusBar';
import { askAI } from '../services/api';

export function Game() {
  const { storyId } = useParams<{ storyId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [story, setStory] = useState<TStory | null>(null);
  const [messages, setMessages] = useState<TMessage[]>([]);
  const [askCount, setAskCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [showFallbackHint, setShowFallbackHint] = useState(false);

  useEffect(() => {
    const stateStory = location.state?.story as TStory | undefined;
    if (stateStory && stateStory.id === storyId) {
      setStory(stateStory);
      initWelcomeMessage(stateStory);
      return;
    }

    const foundStory = storiesPool.find((s) => s.id === storyId);
    if (foundStory) {
      setStory(foundStory);
      initWelcomeMessage(foundStory);
    } else {
      navigate('/');
    }
  }, [storyId, navigate, location.state]);

  const initWelcomeMessage = (story: TStory) => {
    const welcomeMessage: TMessage = {
      id: Date.now().toString(),
      role: 'assistant',
      content: `欢迎来到海龟汤游戏！\n\n汤面：${story.surface}\n\n请通过提问来推断故事的真相。我只能回答"是"、"否"或"无关"。\n\n当你猜出答案时，请直接说出来，我会告诉你是否正确！\n\n开始你的提问吧！`,
      timestamp: Date.now(),
    };
    setMessages([welcomeMessage]);
  };

  const handleSendMessage = async (content: string) => {
    if (!story || isLoading) return;

    const userMessage: TMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setAskCount((prev) => prev + 1);
    setIsLoading(true);
    setShowFallbackHint(false);

    const thinkingMessage: TMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: '思考中...',
      timestamp: Date.now(),
      type: 'thinking',
    };
    setMessages((prev) => [...prev, thinkingMessage]);

    try {
      const { answer, usedFallback } = await askAI(content, story);
      
      const isCorrectAnswer = answer.includes('✅') || answer.includes('正确');
      
      setMessages((prev) => {
        const filtered = prev.filter((msg) => msg.id !== thinkingMessage.id);
        
        if (usedFallback) {
          setShowFallbackHint(true);
          setTimeout(() => setShowFallbackHint(false), 3000);
        }
        
        return [
          ...filtered,
          {
            id: (Date.now() + 2).toString(),
            role: 'assistant' as const,
            content: answer,
            timestamp: Date.now(),
            type: isCorrectAnswer ? 'correct' as const : 'normal' as const,
          },
        ];
      });

      if (isCorrectAnswer) {
        setTimeout(() => {
          navigate(`/result/${storyId}?result=solved`, { state: { story } });
        }, 2000);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleRevealStory = () => {
    if (story) {
      navigate(`/result/${storyId}?result=revealed`, { state: { story } });
    }
  };

  const handleEndGame = () => {
    if (story) {
      navigate(`/result/${storyId}?result=gave_up`, { state: { story } });
    }
  };

  const handleQuit = () => {
    navigate('/');
  };

  if (!story) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-slate-400 animate-pulse">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col">
      <StatusBar story={story} questionCount={askCount} onBack={handleQuit} />
      
      <main className="flex-1 p-4 pb-24">
        <div className="max-w-2xl mx-auto">
          <ChatBox
            messages={messages}
            onSendMessage={handleSendMessage}
            disabled={isLoading}
          />
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-slate-800/95 backdrop-blur-sm border-t border-slate-700 p-4">
        <div className="max-w-2xl mx-auto flex gap-3">
          <button
            onClick={handleRevealStory}
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition-all duration-200 active:scale-[0.98] text-sm sm:text-base"
          >
            查看汤底
          </button>
          <button
            onClick={handleEndGame}
            className="flex-1 bg-red-600/80 hover:bg-red-600 text-white py-3 rounded-lg font-medium transition-all duration-200 active:scale-[0.98] text-sm sm:text-base"
          >
            放弃游戏
          </button>
        </div>
      </div>

      {showFallbackHint && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-amber-500/90 backdrop-blur-sm text-slate-900 px-4 py-2 rounded-lg shadow-lg text-sm font-medium animate-fade-in">
          💡 正在使用本地判断
        </div>
      )}
    </div>
  );
}
