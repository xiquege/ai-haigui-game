import { TMessage } from './message';

export type TGameStatus = 'idle' | 'playing' | 'revealed' | 'ended';
export type TGameResult = 'solved' | 'revealed' | 'gave_up' | 'quit' | null;

export interface TGameSession {
  storyId: string;
  status: TGameStatus;
  result: TGameResult;
  askCount: number;
  messages: TMessage[];
  startedAt: number;
  endedAt?: number;
}