import { TStory } from '../types';

function normalizeText(text: string): string {
  return String(text || '')
    .toLowerCase()
    .replace(/[，。、！？；：""''（）【】\s\.,!?'"()\[\]}]/g, '')
    .trim();
}

function extractKeyWords(text: string): string[] {
  const stopWords = ['的', '是', '在', '了', '和', '与', '或', '有', '没', '一个', '这个', '那个', '什么', '怎么', '为什么'];
  const normalized = normalizeText(text);
  const words = new Set<string>();
  
  for (let len = 4; len >= 2; len--) {
    for (let i = 0; i <= normalized.length - len; i++) {
      const word = normalized.substring(i, i + len);
      if (!stopWords.includes(word) && !/^\d+$/.test(word)) {
        words.add(word);
      }
    }
  }
  
  return [...words].slice(0, 15);
}

function calculateMeaningScore(text1: string, text2: string): number {
  const s1 = normalizeText(text1);
  const s2 = normalizeText(text2);
  
  if (!s1 || !s2) return 0;
  if (s1 === s2) return 1;
  if (s1.includes(s2) || s2.includes(s1)) return 0.9;
  
  const words1 = extractKeyWords(s1);
  const words2 = extractKeyWords(s2);
  
  let matchCount = 0;
  let totalWeight = 0;
  
  for (const w1 of words1) {
    let bestMatch = 0;
    for (const w2 of words2) {
      if (w1 === w2) {
        bestMatch = 1;
        break;
      } else if (w1.includes(w2) || w2.includes(w1)) {
        bestMatch = Math.max(bestMatch, 0.8);
      } else {
        const chars1 = new Set(w1);
        const chars2 = new Set(w2);
        let charMatch = 0;
        for (const c of chars1) {
          if (chars2.has(c)) charMatch++;
        }
        const ratio = charMatch / Math.max(chars1.size, chars2.size);
        if (ratio > 0.6) {
          bestMatch = Math.max(bestMatch, ratio * 0.7);
        }
      }
    }
    totalWeight += bestMatch;
  }
  
  const wordScore = words1.length > 0 ? totalWeight / words1.length : 0;
  
  const shorter = s1.length < s2.length ? s1 : s2;
  const longer = s1.length < s2.length ? s2 : s1;
  let charScore = 0;
  
  for (let i = 1; i <= shorter.length; i++) {
    const substr = shorter.substring(shorter.length - i);
    if (longer.includes(substr)) {
      charScore = i / shorter.length;
      break;
    }
  }
  
  return wordScore * 0.6 + charScore * 0.4;
}

function extractCore(text: string): string {
  const normalized = normalizeText(text);
  
  const patterns = [
    /(?:答案|猜|我觉得|应该是|原来|我知道)(?:是|就)?(.+)/i,
    /(?:他|她|它)(?:是|在|的)(.+)/i,
    /(.{2,10})(?:吗|吧|呢)$/
  ];
  
  for (const pattern of patterns) {
    const match = normalized.match(pattern);
    if (match && match[1].length >= 2) {
      return normalizeText(match[1]);
    }
  }
  
  return normalized.slice(0, 12);
}

export function checkAnswerCorrect(userAnswer: string, storyBottom: string): boolean {
  const userCore = extractCore(userAnswer);
  const bottomCore = extractCore(storyBottom);
  
  const score = calculateMeaningScore(userCore, bottomCore);
  
  if (score > 0.25) return true;
  
  const userWords = extractKeyWords(userAnswer);
  const bottomWords = extractKeyWords(storyBottom);
  
  let matches = 0;
  for (const uw of userWords) {
    for (const bw of bottomWords) {
      if (uw.includes(bw) || bw.includes(uw) || uw === bw) {
        matches++;
        break;
      }
    }
  }
  
  const matchRatio = userWords.length > 0 ? matches / userWords.length : 0;
  
  return matchRatio > 0.3;
}

export function guessAnswer(question: string, story: TStory): string {
  const q = normalizeText(question);
  const bottom = normalizeText(story.bottom);
  const surface = normalizeText(story.surface);
  
  if (/^(?:天气|日期|时间|身高|体重|年龄)/.test(q)) {
    return '无关';
  }
  
  if (checkAnswerCorrect(question, story.bottom)) {
    return '✅ 正确！你猜对了！';
  }
  
  const questionWords = extractKeyWords(question);
  const storyWords = [...extractKeyWords(surface), ...extractKeyWords(bottom)];
  
  let related = 0;
  for (const qw of questionWords) {
    for (const sw of storyWords) {
      if (qw.includes(sw) || sw.includes(qw) || qw === sw) {
        related++;
        break;
      }
    }
  }
  
  const relatedRatio = questionWords.length > 0 ? related / questionWords.length : 0;
  
  if (relatedRatio >= 0.4) return '是';
  if (relatedRatio <= 0.1) return '无关';
  return '否';
}
