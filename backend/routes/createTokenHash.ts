import { Request, Response } from 'express';
import { generateTokenHash } from '../utils/generateTokenHash';

export const createTokenHash = async (req: Request, res: Response) => {
  const { userId, topicId } = req.body;

  if (!userId || !topicId) {
    return res.status(400).json({ error: 'Missing userId or topicId' });
  }

  const timestamp = Date.now().toString();
  const hash = generateTokenHash(userId, topicId, timestamp);

  return res.json({ hash, timestamp });
};
