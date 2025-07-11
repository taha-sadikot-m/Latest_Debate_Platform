
import { useState } from 'react';

interface DeepSeekResponse {
  reply: string;
  confidence: number;
  relevance: string;
  model: string;
  timestamp: string;
  processingTime: number;
}

interface UseDeepSeekAIProps {
  topic?: string;
  context?: string;
}

export const useDeepSeekAI = ({ topic, context }: UseDeepSeekAIProps = {}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendToDeepSeek = async (message: string): Promise<DeepSeekResponse | null> => {
    setIsProcessing(true);
    setError(null);

    try {
      const response = await fetch('/api/deepseek', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          context: {
            topic,
            context,
            timestamp: new Date().toISOString()
          }
        }),
      });

      if (!response.ok) {
        throw new Error(`DeepSeek API error: ${response.status}`);
      }

      const data: DeepSeekResponse = await response.json();
      return data;

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('DeepSeek AI Error:', err);
      return null;
    } finally {
      setIsProcessing(false);
    }
  };

  return {
    sendToDeepSeek,
    isProcessing,
    error
  };
};
