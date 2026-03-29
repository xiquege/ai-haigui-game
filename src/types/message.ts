export type TMessageRole = 'user' | 'assistant' | 'system';
export type TMessageType = 'normal' | 'thinking' | 'error' | 'correct';

export interface TMessage {
  id: string;
  role: TMessageRole;
  content: string;
  timestamp: number;
  type?: TMessageType;
}