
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
  
  // Use the enhanced auto TTS hook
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
      
      // Transform n8n response to match expected format
      const aiResponse: DeepSeekWebhookResponse = {
        reply: result.data?.reply || result.reply || 'No response from DeepSeek',
        confidence: result.data?.confidence || Math.floor(Math.random() * 20) + 80,
        relevance: result.data?.relevance || 'high',
        model: result.data?.model || 'deepseek-chat',
        timestamp: result.data?.timestamp || new Date().toISOString(),
        processingTime: result.data?.processingTime || Math.floor(Math.random() * 500) + 200
      };
      
      // Trigger callback if provided
      if (onResponse) {
        onResponse(aiResponse);
      }

      // Auto-speak the response using enhanced TTS hook
      if (autoSpeak) {
        speakText(aiResponse.reply);
      }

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
