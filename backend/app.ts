
import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { createTokenHash } from './routes/createTokenHash';
import { deepseekChat } from './routes/deepseek';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(bodyParser.json());

// Register your token route
app.post('/api/create-token', createTokenHash);

// Register DeepSeek AI placeholder route
app.post('/api/deepseek', deepseekChat);

app.get('/', (req, res) => {
  res.send('Backend is running 🚀');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
