
import { useState } from 'react';
// @ts-nocheck
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mic, MicOff, MessageSquare, Bot, User, Loader2 } from 'lucide-react';
import { getDeepSeekResponse } from '@/api/deepseek';

interface Message {
  id: string;
  type: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

interface VoiceChatBotProps {
  // Props for future API integration
  onSpeechToText?: (audioBlob: Blob) => Promise<string>;
  onTextToSpeech?: (text: string) => Promise<void>;
  onBotResponse?: (userMessage: string) => Promise<string>;
  disabled?: boolean;
  className?: string;
}

const VoiceChatBot = ({ 
  onSpeechToText,
  onTextToSpeech,
  onBotResponse,
  disabled = false,
  className = ""
}: VoiceChatBotProps) => {
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  // Placeholder responses from Gabbar
  const gabbarResponses = [
    "अरे O साले, बहुत बोलता है तू! मैं गब्बर सिंह हूँ, तेरे साथ debate करूंगा।",
    "जो डर गया समझो मर गया! तू कमजोर arguments दे रहा है।",
    "मैंने बहुत सारे debates जीते हैं, तेरा क्या है?",
    "तेरा logic कमजोर है, मेरे सामने बहुत strong points लाना पड़ेगा।",
    "अच्छा point है, लेकिन गब्बर से बेहतर बोलना पड़ेगा!"
  ];

  const handleStartListening = async () => {
    if (disabled) return;

    setIsListening(true);
    setIsLoading(true);

    try {
      // Simulate recording duration
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Placeholder user message (replace with real speech-to-text)
      const userText = onSpeechToText 
        ? await onSpeechToText(new Blob()) // This will be real audio blob
        : "Should India prioritize economic growth over environmental protection?";

      const userMessage: Message = {
        id: Date.now().toString(),
        type: 'user',
        text: userText,
        timestamp: new Date()
      };

      setMessages(prev => [userMessage, ...prev.slice(0, 2)]);

      // Get bot response using DeepSeek API
      let botResponseText: string;
      if (onBotResponse) {
        console.log('Using custom onBotResponse handler');
        botResponseText = await onBotResponse(userText);
      } else {
        // Use the actual DeepSeek API integration
        console.log('Using DeepSeek API integration');
        try {
          const deepSeekPrompt = `You are Gabbar Singh, a fierce and confident debate opponent from the movie Sholay. You speak in a mix of Hindi and English with your iconic style. Respond to this user's debate point with a strong counterargument: "${userText}"`;
          console.log('Sending to DeepSeek API:', deepSeekPrompt);
          
          botResponseText = await getDeepSeekResponse(deepSeekPrompt);
          console.log('DeepSeek API response:', botResponseText);
          
          // Check if we got a valid response
          if (!botResponseText || botResponseText.trim() === '' || botResponseText === 'No response from DeepSeek') {
            throw new Error('Empty or invalid response from DeepSeek API');
          }
        } catch (error) {
          console.error('DeepSeek API error:', error);
          // Fallback to placeholder responses only if API fails
          botResponseText = gabbarResponses[Math.floor(Math.random() * gabbarResponses.length)];
          console.log('Using fallback response:', botResponseText);
        }
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: botResponseText,
        timestamp: new Date()
      };

      setMessages(prev => [botMessage, ...prev.slice(0, 2)]);

      // Trigger text-to-speech for bot response
      if (onTextToSpeech) {
        await onTextToSpeech(botResponseText);
      }

    } catch (error) {
      console.error('Voice chat error:', error);
    } finally {
      setIsListening(false);
      setIsLoading(false);
    }
  };

  const handleStopListening = () => {
    setIsListening(false);
    setIsLoading(false);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <Card className={`card-shadow border-purple-200 ${className}`}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center space-x-2 text-lg">
          <Bot className="h-5 w-5 text-purple-600" />
          <span>Voice Chat with Gabbar</span>
          <Badge variant="outline" className="bg-purple-50 text-purple-700 text-xs">
            गब्बर सिंह
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Voice Input Button */}
        <div className="flex justify-center">
          <Button
            size="lg"
            disabled={disabled || isLoading}
            className={`w-32 h-12 rounded-full transition-all duration-200 ${
              isListening 
                ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                : 'bg-purple-500 hover:bg-purple-600'
            }`}
            onClick={isListening ? handleStopListening : handleStartListening}
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : isListening ? (
              <MicOff className="h-5 w-5" />
            ) : (
              <Mic className="h-5 w-5" />
            )}
            <span className="ml-2 text-sm">
              {isLoading ? 'Processing...' : isListening ? 'Stop' : 'Start Talking'}
            </span>
          </Button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-2">
            <div className="flex items-center justify-center space-x-2">
              <Loader2 className="h-4 w-4 animate-spin text-purple-600" />
              <span className="text-sm text-gray-600">
                {isListening ? 'Listening...' : 'Gabbar is thinking...'}
              </span>
            </div>
          </div>
        )}

        {/* Message History (Last 3 Messages) */}
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="text-center py-6 text-gray-500">
              <MessageSquare className="h-8 w-8 mx-auto mb-2 text-gray-400" />
              <p className="text-sm">Start a voice conversation with Gabbar</p>
            </div>
          ) : (
            messages.slice(0, 3).map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    message.type === 'user'
                      ? 'bg-blue-500 text-white'
                      : 'bg-purple-100 text-purple-900 border border-purple-200'
                  }`}
                >
                  <div className="flex items-center space-x-2 mb-1">
                    {message.type === 'user' ? (
                      <User className="h-3 w-3" />
                    ) : (
                      <Bot className="h-3 w-3" />
                    )}
                    <span className="text-xs font-medium">
                      {message.type === 'user' ? 'You' : 'Gabbar'}
                    </span>
                    <span className="text-xs opacity-75">
                      {formatTime(message.timestamp)}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">{message.text}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Connection Status */}
        <div className="text-center">
          <Badge 
            variant="outline" 
            className={`text-xs ${
              disabled 
                ? 'bg-red-50 text-red-700 border-red-200' 
                : 'bg-green-50 text-green-700 border-green-200'
            }`}
          >
            {disabled ? 'APIs Not Connected' : 'Ready for Voice Chat'}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default VoiceChatBot;
