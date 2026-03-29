import { TMessage } from '../types';

interface MessageProps {
  message: TMessage;
  index: number;
}

export function Message({ message, index }: MessageProps) {
  const isUser = message.role === 'user';
  const messageType = message.type || 'normal';
  
  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('zh-CN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getMessageStyle = () => {
    if (isUser) {
      return 'bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-br-md';
    }
    switch (messageType) {
      case 'error':
        return 'bg-red-900/50 text-red-300 border border-red-700 rounded-bl-md';
      case 'correct':
        return 'bg-green-900/50 text-green-300 border border-green-700 rounded-bl-md';
      case 'thinking':
        return 'bg-slate-700/80 text-slate-300 rounded-bl-md animate-pulse';
      default:
        return 'bg-slate-700 text-slate-100 rounded-bl-md';
    }
  };

  const getMessageIcon = () => {
    if (isUser) return '😎';
    switch (messageType) {
      case 'error':
        return '🤖';
      case 'correct':
        return '🎉';
      case 'thinking':
        return '💭';
      default:
        return '🤔';
    }
  };

  return (
    <div
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-slide-in`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className={`max-w-[80%] sm:max-w-[70%] rounded-2xl px-4 py-3 transition-all duration-300 ${getMessageStyle()}`}>
        <div className="flex items-start gap-2">
          {!isUser && (
            <div className="text-lg flex-shrink-0">
              {getMessageIcon()}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="whitespace-pre-wrap break-words leading-relaxed">
              {message.content}
            </p>
          </div>
          {isUser && (
            <div className="text-lg flex-shrink-0">{getMessageIcon()}</div>
          )}
        </div>
        <div className={`text-xs mt-1 ${isUser ? 'text-amber-100' : 'text-slate-400'} text-right`}>
          {formatTime(message.timestamp)}
        </div>
      </div>
    </div>
  );
}