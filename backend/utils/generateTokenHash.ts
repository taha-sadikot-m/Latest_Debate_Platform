import crypto from 'crypto';

/**
 * Generates a unique token hash using SHA-256
 * @param userId - ID of the user
 * @param topicId - ID of the topic
 * @param timestamp - current timestamp
 * @returns hash string
 */
export function generateTokenHash(userId: string, topicId: string, timestamp: string): string {
  const data = `${userId}:${topicId}:${timestamp}`;
  const hash = crypto.createHash('sha256').update(data).digest('hex');
  return hash;
}
