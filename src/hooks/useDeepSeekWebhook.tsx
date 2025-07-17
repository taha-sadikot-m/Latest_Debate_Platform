
import { useState } from 'react';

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

  const sendToWebhook = async (speechText: string, sessionId?: string): Promise<DeepSeekWebhookResponse | null> => {
    setIsProcessing(true);
    setError(null);

    try {
      const response = await fetch('/api/deepseek-webhook', {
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
      
      if (!result.success) {
        throw new Error(result.error || 'Webhook request failed');
      }

      const aiResponse = result.data as DeepSeekWebhookResponse;
      
      // Trigger callback if provided
      if (onResponse) {
        onResponse(aiResponse);
      }

      // Auto-speak the response if enabled
      if (autoSpeak && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(aiResponse.reply);
        utterance.rate = 0.9;
        utterance.pitch = 1.0;
        utterance.volume = 0.8;
        window.speechSynthesis.speak(utterance);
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
