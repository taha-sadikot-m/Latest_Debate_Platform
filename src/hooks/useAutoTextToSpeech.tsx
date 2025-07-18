// @ts-nocheck
import { useTextToSpeech } from './useTextToSpeech';
import { useCallback, useEffect } from 'react';

interface UseAutoTextToSpeechOptions {
  enabled?: boolean;
  rate?: number;
  pitch?: number;
  volume?: number;
  voiceType?: 'natural' | 'enhanced' | 'default';
}

export const useAutoTextToSpeech = (options: UseAutoTextToSpeechOptions = {}) => {
  const {
    enabled = true,
    rate = 0.9,
    pitch = 1.0,
    volume = 0.8,
    voiceType = 'natural'
  } = options;

  const { speak, cancel, voices, isSupported } = useTextToSpeech({
    rate,
    pitch,
    volume
  });

  const selectBestVoice = useCallback(() => {
    if (!voices.length) return null;

    // Find the best voice based on preference
    const preferenceOrder = {
      natural: ['Natural', 'Enhanced', 'Premium'],
      enhanced: ['Enhanced', 'Premium', 'Natural'],
      default: ['Google', 'Microsoft', 'Apple']
    };

    const keywords = preferenceOrder[voiceType] || preferenceOrder.default;
    
    for (const keyword of keywords) {
      const voice = voices.find(v => 
        v.name.includes(keyword) && v.lang.startsWith('en-')
      );
      if (voice) return voice;
    }

    // Fallback to any English voice
    return voices.find(v => v.lang.startsWith('en-')) || null;
  }, [voices, voiceType]);

  const speakText = useCallback((text: string) => {
    if (!enabled || !isSupported || !text) return;

    // Cancel any ongoing speech
    cancel();

    // Clean text for better speech
    const cleanText = text
      .replace(/[*_~`]/g, '') // Remove markdown formatting
      .replace(/\n+/g, '. ') // Replace line breaks with pauses
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim();

    if (cleanText.length === 0) return;

    // Use the browser's speech synthesis directly for better control
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = rate;
      utterance.pitch = pitch;
      utterance.volume = volume;

      const bestVoice = selectBestVoice();
      if (bestVoice) {
        utterance.voice = bestVoice;
      }

      // Add event handlers for better user experience
      utterance.onstart = () => {
        console.log('Speech started');
      };

      utterance.onend = () => {
        console.log('Speech ended');
      };

      utterance.onerror = (event) => {
        console.error('Speech error:', event.error);
      };

      window.speechSynthesis.speak(utterance);
    }
  }, [enabled, isSupported, rate, pitch, volume, selectBestVoice, cancel]);

  const stopSpeaking = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    cancel();
  }, [cancel]);

  // Auto-load voices
  useEffect(() => {
    if ('speechSynthesis' in window && voices.length === 0) {
      // Trigger voice loading
      window.speechSynthesis.getVoices();
    }
  }, [voices.length]);

  return {
    speakText,
    stopSpeaking,
    isSupported,
    availableVoices: voices,
    bestVoice: selectBestVoice()
  };
};