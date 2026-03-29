export type TMessageRole = 'user' | 'assistant' | 'system';

export interface TMessage {
  id: string;
  role: TMessageRole;
  content: string;
  timestamp: number;
}