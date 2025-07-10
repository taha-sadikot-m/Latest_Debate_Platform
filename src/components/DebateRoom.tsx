
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Mic, MicOff, Video, VideoOff, Users, Trophy } from 'lucide-react';
import { useDebateAI } from '@/hooks/useDebateAI';
import VideoConferencePanel from './debate/VideoConferencePanel';
import ConversationPanel from './debate/ConversationPanel';
import FloatingScorePanel from './debate/FloatingScorePanel';
import VoiceInputButton from './debate/VoiceInputButton';

interface DebateRoomProps {
  debateType: 'ai' | '1v1' | 'mun';
  topic: string;
  language?: string;
  onExit: () => void;
}

interface Message {
  id: string;
  type: 'user' | 'gabbar' | 'system';
  text: string;
  timestamp: Date;
  confidence?: number;
}

interface Participant {
  id: string;
  name: string;
  isLocal: boolean;
  videoEnabled: boolean;
  audioEnabled: boolean;
  speaking: boolean;
  timeRemaining?: number;
}

interface ScoreData {
  creativity: number;
  fluency: number;
  grammar: number;
  confidence: number;
  overall: number;
}

const DebateRoom = ({ debateType, topic, language = 'en', onExit }: DebateRoomProps) => {
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentSpeaker, setCurrentSpeaker] = useState<'student' | 'opponent'>('student');
  const [assignedSide] = useState<'FOR' | 'AGAINST'>(Math.random() > 0.5 ? 'FOR' : 'AGAINST');
  const [participants, setParticipants] = useState<Participant[]>([
    {
      id: 'user',
      name: 'You',
      isLocal: true,
      videoEnabled: true,
      audioEnabled: true,
      speaking: false,
      timeRemaining: 60
    },
    {
      id: 'gabbar',
      name: 'Gabbar Singh',
      isLocal: false,
      videoEnabled: false,
      audioEnabled: true,
      speaking: false,
      timeRemaining: 60
    }
  ]);

  const [scores, setScores] = useState<ScoreData>({
    creativity: 75,
    fluency: 82,
    grammar: 88,
    confidence: 79,
    overall: 81
  });

  const debateAI = useDebateAI({
    topic,
    theme: 'General',
    assignedSide
  });

  const gabbarResponses = [
    "अरे O साले, बहुत बोलता है तू! मैं गब्बर सिंह हूँ, तेरे arguments कमजोर हैं।",
    "जो डर गया समझो मर गया! तू debate में मेरे सामने टिक नहीं सकता।",
    "तेरा logic बिल्कुल गलत है। मैंने बहुत debates जीते हैं।",
    "बहुत strong points चाहिए मेरे सामने जीतने के लिए।",
    "अच्छा point है, लेकिन गब्बर से बेहतर बोलना पड़ेगा!"
  ];

  const handleStartRecording = async () => {
    setIsRecording(true);
    
    // Update participant speaking status
    setParticipants(prev => prev.map(p => 
      p.id === 'user' ? { ...p, speaking: true } : p
    ));

    // Simulate recording for 2-5 seconds
    const recordingDuration = Math.random() * 3000 + 2000;
    
    setTimeout(() => {
      handleStopRecording();
    }, recordingDuration);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
    
    // Update participant speaking status
    setParticipants(prev => prev.map(p => 
      p.id === 'user' ? { ...p, speaking: false } : p
    ));

    // Simulate user message
    const userTexts = [
      "I believe renewable energy is crucial for our future because it addresses climate change while creating sustainable economic opportunities.",
      "The transition to clean energy will create millions of jobs while reducing our carbon footprint significantly.",
      "We must invest in solar and wind power infrastructure to ensure energy independence for our country."
    ];

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: userTexts[Math.floor(Math.random() * userTexts.length)],
      timestamp: new Date(),
      confidence: Math.floor(Math.random() * 20) + 80
    };

    setMessages(prev => [userMessage, ...prev]);

    // Update scores based on speech
    setScores(prev => ({
      creativity: Math.min(100, prev.creativity + Math.floor(Math.random() * 10 - 2)),
      fluency: Math.min(100, prev.fluency + Math.floor(Math.random() * 8 - 2)),
      grammar: Math.min(100, prev.grammar + Math.floor(Math.random() * 6 - 1)),
      confidence: Math.min(100, prev.confidence + Math.floor(Math.random() * 12 - 3)),
      overall: 0
    }));

    // Generate Gabbar response after a delay
    setTimeout(() => {
      setParticipants(prev => prev.map(p => 
        p.id === 'gabbar' ? { ...p, speaking: true } : p
      ));

      const gabbarMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'gabbar',
        text: gabbarResponses[Math.floor(Math.random() * gabbarResponses.length)],
        timestamp: new Date()
      };

      setMessages(prev => [gabbarMessage, ...prev]);

      setTimeout(() => {
        setParticipants(prev => prev.map(p => 
          p.id === 'gabbar' ? { ...p, speaking: false } : p
        ));
      }, 2000);
    }, 1500);
  };

  // Calculate overall score
  useEffect(() => {
    const overall = Math.round((scores.creativity + scores.fluency + scores.grammar + scores.confidence) / 4);
    setScores(prev => ({ ...prev, overall }));
  }, [scores.creativity, scores.fluency, scores.grammar, scores.confidence]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Trophy className="h-6 w-6 text-indigo-600" />
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Debate Arena
                </h1>
              </div>
              <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
                {debateType.toUpperCase()}
              </Badge>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                {assignedSide}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  {participants.length} participants
                </span>
              </div>
              <Button variant="outline" onClick={onExit}>
                Exit Room
              </Button>
            </div>
          </div>
          
          <div className="mt-3">
            <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Topic: {topic}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content - Two Column Layout */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-200px)]">
          {/* Left Column - Video Conference */}
          <div className="space-y-6">
            <VideoConferencePanel 
              participants={participants}
              onToggleVideo={(id) => {
                setParticipants(prev => prev.map(p => 
                  p.id === id ? { ...p, videoEnabled: !p.videoEnabled } : p
                ));
              }}
              onToggleAudio={(id) => {
                setParticipants(prev => prev.map(p => 
                  p.id === id ? { ...p, audioEnabled: !p.audioEnabled } : p
                ));
              }}
            />
          </div>

          {/* Right Column - Conversation Panel */}
          <div className="flex flex-col space-y-6">
            <ConversationPanel messages={messages} />
            
            <VoiceInputButton
              isRecording={isRecording}
              onStartRecording={handleStartRecording}
              onStopRecording={handleStopRecording}
              disabled={currentSpeaker !== 'student'}
            />
          </div>
        </div>
      </div>

      {/* Floating Score Panel */}
      <FloatingScorePanel scores={scores} />
    </div>
  );
};

export default DebateRoom;
