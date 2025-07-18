
// @ts-nocheck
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
  debateType: 'ai' | '1v1' | 'mun';
  onToggleVideo: (id: string) => void;
  onToggleAudio: (id: string) => void;
}

const VideoConferencePanel = ({ participants, debateType, onToggleVideo, onToggleAudio }: VideoConferencePanelProps) => {
  const formatTime = (seconds?: number) => {
    if (!seconds) return '--:--';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getGridLayout = () => {
    const count = participants.length;
    if (count === 1) return 'grid-cols-1';
    if (count === 2) return 'grid-cols-1 lg:grid-cols-2';
    if (count <= 4) return 'grid-cols-2';
    return 'grid-cols-2 lg:grid-cols-3';
  };

  const getTileSize = () => {
    const count = participants.length;
    if (count === 1) return 'aspect-video';
    if (count === 2) return 'aspect-video';
    return 'aspect-square';
  };

  return (
    <Card className="h-full card-shadow-lg border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg">
      <CardContent className="p-6 h-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            {debateType === 'ai' ? 'Your Camera' : 
             debateType === '1v1' ? 'Live 1v1 Debate' : 
             'Multi-Participant Debate'}
          </h2>
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
            Live
          </Badge>
        </div>

        <div className={`grid ${getGridLayout()} gap-4 h-[calc(100%-80px)]`}>
          {participants.map((participant) => (
            <Card 
              key={participant.id}
              className={`relative overflow-hidden transition-all duration-300 ${getTileSize()} ${
                participant.speaking 
                  ? 'ring-4 ring-indigo-500 shadow-2xl scale-[1.05] z-10' 
                  : 'hover:shadow-lg'
              }`}
            >
              <CardContent className="p-0 h-full bg-gradient-to-br from-gray-800 to-gray-900 relative">
                {/* Video Feed Placeholder */}
                {participant.videoEnabled ? (
                  <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-purple-900 flex items-center justify-center">
                    <div className="text-center">
                      {participant.isLocal ? (
                        <div className="text-8xl mb-2">👤</div>
                      ) : (
                        <div className="text-8xl mb-2">
                          {participant.id === 'opponent' ? '🧑‍💼' : 
                           participant.id === 'participant2' ? '👩‍💼' :
                           participant.id === 'participant3' ? '🧑‍🎓' : '👨‍💻'}
                        </div>
                      )}
                      <p className="text-white text-sm font-medium">{participant.name}</p>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <div className="text-center">
                      <User className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-400 text-sm font-medium">{participant.name}</p>
                      <p className="text-gray-500 text-xs mt-1">Camera Off</p>
                    </div>
                  </div>
                )}

                {/* Active Speaker Glow Effect */}
                {participant.speaking && (
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-indigo-500/20 animate-pulse" />
                )}

                {/* Participant Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-white font-semibold text-sm">{participant.name}</h3>
                      {participant.isLocal && (
                        <Badge className="bg-blue-500 text-white text-xs px-2 py-0.5">
                          You
                        </Badge>
                      )}
                    </div>
                    
                    {participant.timeRemaining && (
                      <div className="flex items-center space-x-1 bg-black/60 rounded-full px-3 py-1">
                        <Clock className="h-3 w-3 text-white" />
                        <span className="text-white text-xs font-mono font-medium">
                          {formatTime(participant.timeRemaining)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Audio/Video Status Icons */}
                <div className="absolute top-4 right-4 flex space-x-2">
                  <div className={`p-2 rounded-full backdrop-blur-sm ${
                    participant.audioEnabled 
                      ? 'bg-green-500/90' 
                      : 'bg-red-500/90'
                  }`}>
                    {participant.audioEnabled ? (
                      <Mic className="h-4 w-4 text-white" />
                    ) : (
                      <MicOff className="h-4 w-4 text-white" />
                    )}
                  </div>
                  <div className={`p-2 rounded-full backdrop-blur-sm ${
                    participant.videoEnabled 
                      ? 'bg-green-500/90' 
                      : 'bg-red-500/90'
                  }`}>
                    {participant.videoEnabled ? (
                      <Video className="h-4 w-4 text-white" />
                    ) : (
                      <VideoOff className="h-4 w-4 text-white" />
                    )}
                  </div>
                </div>

                {/* Speaking Indicator */}
                {participant.speaking && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-red-500 text-white animate-pulse">
                      🔴 Speaking
                    </Badge>
                  </div>
                )}
              </CardContent>

              {/* Controls for Local User */}
              {participant.isLocal && (
                <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-3">
                  <Button
                    size="sm"
                    variant={participant.audioEnabled ? "default" : "destructive"}
                    onClick={() => onToggleAudio(participant.id)}
                    className="rounded-full w-12 h-12 p-0 shadow-lg"
                  >
                    {participant.audioEnabled ? (
                      <Mic className="h-5 w-5" />
                    ) : (
                      <MicOff className="h-5 w-5" />
                    )}
                  </Button>
                  <Button
                    size="sm"
                    variant={participant.videoEnabled ? "default" : "destructive"}
                    onClick={() => onToggleVideo(participant.id)}
                    className="rounded-full w-12 h-12 p-0 shadow-lg"
                  >
                    {participant.videoEnabled ? (
                      <Video className="h-5 w-5" />
                    ) : (
                      <VideoOff className="h-5 w-5" />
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
