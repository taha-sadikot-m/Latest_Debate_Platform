import React, { useState } from 'react';
import { useSpeechToText } from '../hooks/useSTT';
import { useTextToSpeech } from '../hooks/useTTS';
import { useGabbarBot } from '../hooks/useDeepSeek';

export const VoiceChatBot: React.FC = () => {
  const [messages, setMessages] = useState<string[]>([]);
  const { startListening } = useSpeechToText();
  const { speak } = useTextToSpeech();
  const { getReply } = useGabbarBot();

  const handleStart = () => {
    startListening(async (text) => {
      setMessages((prev) => [...prev, `You: ${text}`]);

      const reply = await getReply(text);
      setMessages((prev) => [...prev, `Gabbar AI: ${reply}`]);
      speak(reply);
    });
  };

  return (
    <div className="p-6 space-y-4">
      <div className="h-60 overflow-y-auto border p-4 rounded bg-white shadow">
        {messages.map((msg, idx) => (
          <div key={idx} className="mb-2">{msg}</div>
        ))}
      </div>
      <button
        className="px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700"
        onClick={handleStart}
      >
        🎤 Start Speaking
      </button>
    </div>
  );
};
