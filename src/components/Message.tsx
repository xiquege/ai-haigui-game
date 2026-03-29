import { TMessage } from '../types';

interface MessageProps {
  message: TMessage;
  index: number;
}

export function Message({ message, index }: MessageProps) {
  const isUser = message.role === 'user';
  const isError = message.content.includes('❌');
  const isCorrect = message.content.includes('✅');
  
  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-slide-in`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div
        className={`max-w-[80%] sm:max-w-[70%] rounded-2xl px-4 py-3 transition-all duration-300 ${
          isUser
            ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-br-md'
            : isError
            ? 'bg-red-900/50 text-red-300 border border-red-700 rounded-bl-md'
            : isCorrect
            ? 'bg-green-900/50 text-green-300 border border-green-700 rounded-bl-md'
            : 'bg-slate-700 text-slate-100 rounded-bl-md'
        }`}
      >
        <div className="flex items-start gap-2">
          {!isUser && (
            <div className="text-lg flex-shrink-0">
              {isError ? '🤖' : isCorrect ? '🎉' : '🤔'}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="whitespace-pre-wrap break-words leading-relaxed">
              {message.content}
            </p>
          </div>
          {isUser && (
            <div className="text-lg flex-shrink-0">😎</div>
          )}
        </div>
        <div className={`text-xs mt-1 ${isUser ? 'text-amber-100' : 'text-slate-400'} text-right`}>
          {formatTime(message.timestamp)}
        </div>
      </div>
    </div>
  );
}