import React, { useState, useRef } from "react";
import FloatingMicrophone from "./FloatingMicrophone";
import { getDeepSeekResponse } from "../api/deepseek";

const VoiceChat = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isDeepSeekProcessing, setIsDeepSeekProcessing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const recognitionRef = useRef<any>(null);

  const startRecording = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("SpeechRecognition is not supported in your browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setIsRecording(true);
      setTranscript("");
      setResponse("");
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      setIsRecording(false);
    };

    recognition.onresult = async (event: any) => {
      const result = event.results[0][0].transcript;
      setTranscript(result);
      setIsRecording(false);
      setIsDeepSeekProcessing(true);

      try {
        const reply = await getDeepSeekResponse(result);
        setResponse(reply);
      } catch (err) {
        console.error("DeepSeek API error:", err);
        setResponse("Failed to get response from DeepSeek.");
      } finally {
        setIsDeepSeekProcessing(false);
      }
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognition.start();
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="relative min-h-screen p-4">
      <div className="max-w-xl mx-auto pt-10">
        <h2 className="text-xl font-bold mb-4">Live Conversation</h2>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-1">You:</h3>
          <div className="bg-gray-100 p-3 rounded-md min-h-[60px]">{transcript}</div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-1">Gabbar AI:</h3>
          <div className="bg-yellow-100 p-3 rounded-md min-h-[60px]">{response}</div>
        </div>
      </div>

      <FloatingMicrophone
        isRecording={isRecording}
        onStartRecording={startRecording}
        onStopRecording={stopRecording}
        disabled={false}
        isDeepSeekProcessing={isDeepSeekProcessing}
        id="mic-button"
      />
    </div>
  );
};

export default VoiceChat;
