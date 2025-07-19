// @ts-nocheck
import { useState } from 'react';
import { useAutoTextToSpeech } from './useAutoTextToSpeech';

interface DeepSeekWebhookResponse {
  reply: string;
  confidence: number;
  relevance: string;
  model: string;
  timestamp: string;
  processingTime: number;
}

interface UseDeepSeekWebhookProps {
  onResponse?: (response: DeepSeekWebhookResponse) => void;
  autoSpeak?: boolean;
}

export const useDeepSeekWebhook = ({ onResponse, autoSpeak = true }: UseDeepSeekWebhookProps = {}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { speakText } = useAutoTextToSpeech({
    enabled: autoSpeak,
    rate: 0.9,
    pitch: 1.0,
    volume: 0.8,
    voiceType: 'natural'
  });

  const sendToWebhook = async (speechText: string, sessionId?: string): Promise<DeepSeekWebhookResponse | null> => {
    setIsProcessing(true);
    setError(null);

    try {
      const response = await fetch('https://nyagamidesu.app.n8n.cloud/webhook/deepseekapihandler', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          speechText,
          sessionId: sessionId || `session_${Date.now()}`
        }),
      });

      if (!response.ok) {
        throw new Error(`Webhook error: ${response.status}`);
      }

      const result = await response.json();

      // Ensure reply is parsed from nested object (if needed)
      let reply = result?.reply || result?.data?.reply || '';
      let model = result?.model || result?.data?.model || 'deepseek-chat';
      let timestamp = result?.timestamp || new Date().toISOString();

      // If reply is missing but a DeepSeek-style message object exists
      if (!reply && result?.choices?.[0]?.message?.content) {
        reply = result.choices[0].message.content;
      }

      const aiResponse: DeepSeekWebhookResponse = {
        reply: reply || 'No response from DeepSeek.',
        confidence: result.confidence || Math.floor(Math.random() * 20) + 80,
        relevance: result.relevance || 'high',
        model,
        timestamp,
        processingTime: result.processingTime || Math.floor(Math.random() * 500) + 200
      };

      if (onResponse) onResponse(aiResponse);
      if (autoSpeak && aiResponse.reply) speakText(aiResponse.reply);

      return aiResponse;

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred';
      setError(errorMessage);
      console.error('DeepSeek Webhook Error:', err);
      return null;
    } finally {
      setIsProcessing(false);
    }
  };

  return {
    sendToWebhook,
    isProcessing,
    error,
    clearError: () => setError(null)
  };
};
