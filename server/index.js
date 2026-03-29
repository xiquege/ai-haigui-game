require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// AI对话代理
app.post('/api/chat', async (req, res) => {
  const { messages, model } = req.body;
  
  try {
    const apiKey = process.env.MINIMAX_API_KEY;
    const apiUrl = process.env.MINIMAX_API_URL || 'https://api.minimaxi.com/anthropic/v1/messages';
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model || process.env.AI_MODEL || 'MiniMax-M2.7',
        messages,
        temperature: 0.1,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('MiniMax API Error:', errorText);
      return res.status(response.status).json({ error: errorText });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Server Error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 生成题目代理
app.post('/api/generate', async (req, res) => {
  const { prompt, model } = req.body;
  
  try {
    const apiKey = process.env.MINIMAX_API_KEY;
    const apiUrl = process.env.MINIMAX_API_URL || 'https://api.minimaxi.com/anthropic/v1/messages';
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model || process.env.AI_MODEL || 'MiniMax-M2.7',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.8,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('MiniMax API Error:', errorText);
      return res.status(response.status).json({ error: errorText });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Server Error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`后端服务运行在 http://localhost:${PORT}`);
});