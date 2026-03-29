import { TStory } from '../types';
import { guessAnswer } from './gameLogic';

const API_BASE_URL = import.meta.env.VITE_API_URL || '';

export async function askAI(question: string, story: TStory): Promise<{ answer: string; usedFallback: boolean }> {
  const url = API_BASE_URL ? `${API_BASE_URL}/api/chat` : '/api/chat';
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        question,
        story
      }),
      signal: AbortSignal.timeout(10000)
    });

    if (!response.ok) {
      console.warn(`API请求失败: ${response.status}, 使用本地判断`);
      const answer = guessAnswer(question, story);
      return { answer, usedFallback: true };
    }

    const data = await response.json();

    if (!data.success) {
      console.warn('API返回失败, 使用本地判断');
      const answer = guessAnswer(question, story);
      return { answer, usedFallback: true };
    }

    return { answer: data.answer, usedFallback: false };
  } catch (error) {
    console.warn('API调用异常, 使用本地判断:', error);
    const answer = guessAnswer(question, story);
    return { answer, usedFallback: true };
  }
}

export function isAPIConfigured(): boolean {
  return !!API_BASE_URL;
}
