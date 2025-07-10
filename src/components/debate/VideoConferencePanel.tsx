
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Video, VideoOff, Mic, MicOff, Clock, User } from 'lucide-react';

interface Participant {
  id: string;
  name: string;
  isLocal: boolean;
  videoEnabled: boolean;
  audioEnabled: boolean;
  speaking: boolean;
  timeRemaining?: number;
}

interface VideoConferencePanelProps {
  participants: Participant[];
  onToggleVideo: (id: string) => void;
  onToggleAudio: (id: string) => void;
}

const VideoConferencePanel = ({ participants, onToggleVideo, onToggleAudio }: VideoConferencePanelProps) => {
  const formatTime = (seconds?: number) => {
    if (!seconds) return '--:--';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="h-full card-shadow-lg border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg">
      <CardContent className="p-6 h-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Live Debate Room
          </h2>
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
            Live
          </Badge>
        </div>

        <div className="grid grid-cols-1 gap-4 h-[calc(100%-80px)]">
          {participants.map((participant) => (
            <Card 
              key={participant.id}
              className={`relative overflow-hidden transition-all duration-300 ${
                participant.speaking 
                  ? 'ring-2 ring-indigo-500 shadow-lg scale-[1.02]' 
                  : 'hover:shadow-md'
              }`}
            >
              <CardContent className="p-0 aspect-video bg-gradient-to-br from-gray-800 to-gray-900 relative">
                {/* Video Feed Placeholder */}
                {participant.videoEnabled ? (
                  <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-purple-900 flex items-center justify-center">
                    {participant.id === 'user' ? (
                      <div className="text-6xl">👤</div>
                    ) : (
                      <div className="text-6xl">🥸</div>
                    )}
                  </div>
                ) : (
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <div className="text-center">
                      <User className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-400 text-sm">Camera Off</p>
                    </div>
                  </div>
                )}

                {/* Speaking Indicator */}
                {participant.speaking && (
                  <div className="absolute inset-0 border-4 border-indigo-500 animate-pulse rounded-lg" />
                )}

                {/* Participant Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-white font-medium">{participant.name}</h3>
                      {participant.id === 'gabbar' && (
                        <Badge className="bg-red-500 text-white text-xs">
                          गब्बर
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      {participant.timeRemaining && (
                        <div className="flex items-center space-x-1 bg-black/50 rounded-full px-2 py-1">
                          <Clock className="h-3 w-3 text-white" />
                          <span className="text-white text-xs font-mono">
                            {formatTime(participant.timeRemaining)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Audio/Video Status Icons */}
                <div className="absolute top-3 right-3 flex space-x-2">
                  <div className={`p-1.5 rounded-full ${
                    participant.audioEnabled 
                      ? 'bg-green-500/80' 
                      : 'bg-red-500/80'
                  }`}>
                    {participant.audioEnabled ? (
                      <Mic className="h-3 w-3 text-white" />
                    ) : (
                      <MicOff className="h-3 w-3 text-white" />
                    )}
                  </div>
                  <div className={`p-1.5 rounded-full ${
                    participant.videoEnabled 
                      ? 'bg-green-500/80' 
                      : 'bg-red-500/80'
                  }`}>
                    {participant.videoEnabled ? (
                      <Video className="h-3 w-3 text-white" />
                    ) : (
                      <VideoOff className="h-3 w-3 text-white" />
                    )}
                  </div>
                </div>
              </CardContent>

              {/* Controls for Local User */}
              {participant.isLocal && (
                <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  <Button
                    size="sm"
                    variant={participant.audioEnabled ? "default" : "destructive"}
                    onClick={() => onToggleAudio(participant.id)}
                    className="rounded-full w-10 h-10 p-0"
                  >
                    {participant.audioEnabled ? (
                      <Mic className="h-4 w-4" />
                    ) : (
                      <MicOff className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant={participant.videoEnabled ? "default" : "destructive"}
                    onClick={() => onToggleVideo(participant.id)}
                    className="rounded-full w-10 h-10 p-0"
                  >
                    {participant.videoEnabled ? (
                      <Video className="h-4 w-4" />
                    ) : (
                      <VideoOff className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              )}
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default VideoConferencePanel;
