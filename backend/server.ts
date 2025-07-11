import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ✅ Define API response type
interface OpenRouterResponse {
  choices: {
    message: {
      content: string;
    };
  }[];
}

app.post('/api/deepseek', async (req: Request, res: Response) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://your-site.com',
        'X-Title': 'MyDebate.ai'
      },
      body: JSON.stringify({
        model: 'deepseek/deepseek-chat-v3-0324:free',
        messages: [
          {
            role: 'system',
            content: 'You are Gabbar AI, a bold, dramatic, and witty AI debater. Respond with flair, but stay relevant to debate context.'
          },
          {
            role: 'user',
            content: message
          }
        ]
      })
    });

    const result = await response.json() as OpenRouterResponse;
    const reply = result?.choices?.[0]?.message?.content || 'Gabbar AI is thinking...';
    res.json({ reply });

  } catch (error) {
    console.error('Error contacting DeepSeek:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
