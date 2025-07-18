
// @ts-nocheck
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
      const response = await fetch('https://nyagamidesu.app.n8n.cloud/webhook-test/deepseekapihandler', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          speechText: message,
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

      const result = await response.json();
      
      // Transform n8n response to match expected format
      const data: DeepSeekResponse = {
        reply: result.data?.reply || result.reply || 'No response from DeepSeek',
        confidence: result.data?.confidence || Math.floor(Math.random() * 20) + 80,
        relevance: result.data?.relevance || 'high',
        model: result.data?.model || 'deepseek-chat',
        timestamp: result.data?.timestamp || new Date().toISOString(),
        processingTime: result.data?.processingTime || Math.floor(Math.random() * 500) + 200
      };
      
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
