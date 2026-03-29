import { useState, useRef, useEffect } from 'react';
import { TMessage } from '../types';
import { Message } from './Message';

interface ChatBoxProps {
  messages: TMessage[];
  onSendMessage: (content: string) => void;
  disabled?: boolean;
}

export function ChatBox({ messages, onSendMessage, disabled }: ChatBoxProps) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !disabled) {
      onSendMessage(input.trim());
      setInput('');
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700 flex flex-col h-[500px] sm:h-[600px]">
      {/* 消息列表 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 animate-pulse">
            <div className="text-4xl mb-4">💬</div>
            <p>开始你的提问吧！</p>
          </div>
        ) : (
          messages.map((message, index) => (
            <Message key={message.id} message={message} index={index} />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 输入框 */}
      <form onSubmit={handleSubmit} className="border-t border-slate-700 p-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={disabled ? '等待回复中...' : '输入问题...'}
              disabled={disabled}
              className="w-full bg-slate-700 text-white rounded-lg px-4 py-3 pr-12 resize-none focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed placeholder-slate-400"
              rows={1}
            />
            {disabled && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <div className="animate-spin w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full"></div>
              </div>
            )}
          </div>
          <button
            type="submit"
            disabled={!input.trim() || disabled}
            className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:from-slate-600 disabled:to-slate-600 text-white font-bold px-6 py-3 rounded-lg transition-all duration-200 transform disabled:scale-100 hover:scale-105 active:scale-95 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <span>发送</span>
            <span className="hidden sm:inline">→</span>
          </button>
        </div>
        <p className="text-xs text-slate-500 mt-2 text-center">
          按 Enter 发送，Shift + Enter 换行
        </p>
      </form>
    </div>
  );
}