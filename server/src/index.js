require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} - ${res.statusCode} (${duration}ms)`);
  });
  next();
});

app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: '后端服务正常运行！',
    mode: 'local',
    timestamp: new Date().toISOString()
  });
});

app.get('/', (req, res) => {
  res.json({
    name: 'AI海龟汤后端服务',
    version: '1.0.0',
    mode: 'local',
    endpoints: { test: 'GET /api/test', chat: 'POST /api/chat' }
  });
});

function normalizeText(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[，。、！？；：""''（）【】\s\.,!?'"()\[\]}]/g, '')
    .trim();
}

function extractKeyWords(text) {
  const stopWords = ['的', '是', '在', '了', '和', '与', '或', '有', '没', '一个', '这个', '那个', '什么', '怎么', '为什么'];
  const normalized = normalizeText(text);
  const words = new Set();
  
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

function calculateMeaningScore(text1, text2) {
  const s1 = normalizeText(text1);
  const s2 = normalizeText(text2);
  
  if (!s1 || !s2) return 0;
  if (s1 === s2) return 1;
  if (s1.includes(s2) || s2.includes(s1)) return 0.9;
  
  const words1 = extractKeyWords(s1);
  const words2 = extractKeyWords(s2);
  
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

function extractCore(text) {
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

function checkAnswerCorrect(userAnswer, storyBottom) {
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

function guessAnswer(question, story) {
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

app.post('/api/chat', async (req, res) => {
  const { question, story } = req.body || {};
  const requestId = Date.now().toString(36);
  
  console.log(`\n📨 Question: "${question}"`);
  console.log(`📖 Story: "${story?.title || 'unknown'}"`);
  
  if (!question || !story) {
    return res.status(400).json({ success: false, error: '缺少参数', requestId });
  }
  
  if (!story.surface || !story.bottom) {
    return res.status(400).json({ success: false, error: '故事格式错误', requestId });
  }
  
  const answer = guessAnswer(question, story);
  console.log(`💡 Local answer: ${answer}`);
  
  res.json({ success: true, answer, requestId, mode: 'local' });
});

app.listen(PORT, () => {
  console.log(`\n🚀 服务运行在 http://localhost:${PORT}`);
  console.log(`📌 模式: 本地判断 (不调用外部AI)\n`);
});
