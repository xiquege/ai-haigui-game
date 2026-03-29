import { useEffect, useState } from 'react';

interface ErrorToastProps {
  message: string;
  onClose: () => void;
  duration?: number;
}

export function ErrorToast({ message, onClose, duration = 4000 }: ErrorToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const timer = setTimeout(() => {
      setIsLeaving(true);
      setTimeout(onClose, 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ${
        isVisible && !isLeaving ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="bg-red-900/95 backdrop-blur-sm border border-red-700 rounded-xl px-4 py-3 shadow-lg shadow-red-500/20 max-w-[90vw] sm:max-w-md">
        <div className="flex items-start gap-3">
          <div className="text-2xl flex-shrink-0 animate-shake">⚠️</div>
          <div className="flex-1 min-w-0">
            <p className="text-red-200 font-medium text-sm leading-relaxed">
              {message}
            </p>
          </div>
          <button
            onClick={() => {
              setIsLeaving(true);
              setTimeout(onClose, 300);
            }}
            className="text-red-400 hover:text-red-200 transition-colors flex-shrink-0"
          >
            ✕
          </button>
        </div>
        <div className="mt-2 h-1 bg-red-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-red-400 animate-shrink"
            style={{ animationDuration: `${duration}ms` }}
          />
        </div>
      </div>
    </div>
  );
}