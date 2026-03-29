export type TDifficulty = 'easy' | 'medium' | 'hard';

export interface TStory {
  id: string;
  title: string;
  difficulty: TDifficulty;
  surface: string;
  bottom: string;
}