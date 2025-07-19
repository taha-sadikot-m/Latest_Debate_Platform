import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  ArrowLeft, 
  Users, 
  Clock, 
  Trophy, 
  MessageSquare, 
  Mic, 
  MicOff, 
  Volume2, 
  Send, 
  Timer, 
  Star, 
  Copy, 
  UserPlus, 
  LogIn, 
  Share2, 
  Link, 
  CheckCircle, 
  Eye,
  Bot,
  User,
  Video,
  Camera,
  CameraOff
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { debateHistoryService } from '@/services/temporaryDebateHistoryService';
import { useVideoCall } from '@/hooks/useVideoCall';
import type { 
  HumanDebateRecord, 
  ChatMessage, 
  Participant, 
  RoomUser 
} from '@/types/debate';

interface HumanDebateRoomProps {
  topic: string;
  onExit: () => void;
  roomId?: string;
}

const HumanDebateRoom = ({ topic, onExit, roomId }: HumanDebateRoomProps) => {
  const { toast } = useToast();
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  
  // Room state
  const [currentRoomId, setCurrentRoomId] = useState<string>(roomId || '');
  const [isRoomHost, setIsRoomHost] = useState<boolean>(!!roomId);
  const [roomStatus, setRoomStatus] = useState<'waiting' | 'active' | 'completed'>('waiting');
  const [waitingForOpponent, setWaitingForOpponent] = useState(!roomId);
  
  // User state
  const [currentUser, setCurrentUser] = useState<RoomUser | null>(null);
  const [selectedSide, setSelectedSide] = useState<'FOR' | 'AGAINST' | 'OBSERVER' | null>(null);
  
  // Participants and messages
  const [participants, setParticipants] = useState<RoomUser[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentMessage, setCurrentMessage] = useState('');
  
  // UI state
  const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false);
  const [isJoinDialogOpen, setIsJoinDialogOpen] = useState(false);
  const [joinRoomId, setJoinRoomId] = useState('');
  const [debateEnded, setDebateEnded] = useState(false);
  
  // Debate state
  const [speakingTime, setSpeakingTime] = useState(0);
  const [currentSpeaker, setCurrentSpeaker] = useState<string>('');
  const [isMyTurn, setIsMyTurn] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  // Video call state
  const [showVideoPanel, setShowVideoPanel] = useState(false);
  const userId = currentUser?.id || `user_${Date.now()}`;
  
  // Initialize video call hook
  const {
    localStream,
    remoteStream,
    isCameraOn,
    isConnected,
    toggleCamera,
    localVideoRef,
    remoteVideoRef,
    cleanup: cleanupVideo
  } = useVideoCall({
    roomId: currentRoomId,
    userId,
    isObserver: selectedSide === 'OBSERVER',
    onRemoteStreamReceived: (stream) => {
      console.log('Remote stream received:', stream);
    },
    onError: (error) => {
      toast({
        title: 'Video Error',
        description: error.message,
        variant: 'destructive',
      });
    }
  });

  // Initialize user
  useEffect(() => {
    const userId = `user_${Date.now()}`;
    const userName = `User_${Math.floor(Math.random() * 1000)}`;
    
    setCurrentUser({
      id: userId,
      name: userName,
      side: null,
      isActive: true,
      joinedAt: new Date().toISOString(),
      lastSeen: new Date().toISOString()
    });
  }, []);

  // Scroll to bottom when messages update
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Auto-save debate to history
  useEffect(() => {
    if (currentRoomId && participants.length > 0) {
      saveDebateToHistory();
    }
  }, [currentRoomId, participants, messages, roomStatus]);

  // Cleanup video on unmount
  useEffect(() => {
    return () => {
      cleanupVideo();
    };
  }, [cleanupVideo]);

  const generateRoomId = () => {
    return `room_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  };

  const copyRoomId = () => {
    if (currentRoomId) {
      navigator.clipboard.writeText(currentRoomId);
      toast({
        title: 'Room ID Copied',
        description: 'Room ID has been copied to clipboard',
      });
    }
  };

  const handleCreateRoom = () => {
    const newRoomId = generateRoomId();
    setCurrentRoomId(newRoomId);
    setIsRoomHost(true);
    setRoomStatus('waiting');
    setWaitingForOpponent(true);
    
    // Add host as first participant
    if (currentUser) {
      const hostParticipant: RoomUser = {
        ...currentUser,
        side: selectedSide || 'FOR'
      };
      setParticipants([hostParticipant]);
    }
    
    toast({
      title: 'Room Created',
      description: `Room ID: ${newRoomId}`,
    });
  };

  const handleJoinRoom = () => {
    if (!joinRoomId.trim()) {
      toast({
        title: 'Invalid Room ID',
        description: 'Please enter a valid room ID',
        variant: 'destructive',
      });
      return;
    }

    setCurrentRoomId(joinRoomId);
    setIsRoomHost(false);
    setRoomStatus('waiting');
    setWaitingForOpponent(false);
    setIsJoinDialogOpen(false);
    
    // Add user as participant
    if (currentUser) {
      const userParticipant: RoomUser = {
        ...currentUser,
        side: selectedSide || 'OBSERVER'
      };
      setParticipants([userParticipant]);
    }
    
    toast({
      title: 'Joined Room',
      description: `Successfully joined room: ${joinRoomId}`,
    });
  };

  const selectSide = (side: 'FOR' | 'AGAINST' | 'OBSERVER') => {
    setSelectedSide(side);
    
    if (currentUser) {
      const updatedUser = { ...currentUser, side };
      setCurrentUser(updatedUser);
      
      // Update in participants list
      setParticipants(prev => 
        prev.map(p => p.id === currentUser.id ? updatedUser : p)
      );
    }
  };

  const handleSendMessage = () => {
    if (!currentMessage.trim() || !currentUser || !selectedSide) return;

    const newMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      text: currentMessage.trim(),
      side: selectedSide,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, newMessage]);
    setCurrentMessage('');
  };

  const handleStartDebate = () => {
    if (participants.length < 2) {
      toast({
        title: 'Not Enough Participants',
        description: 'Need at least 2 participants to start debate',
        variant: 'destructive',
      });
      return;
    }

    setRoomStatus('active');
    setWaitingForOpponent(false);
    
    // Add system message
    const systemMessage: ChatMessage = {
      id: `sys_${Date.now()}`,
      senderId: 'system',
      senderName: 'System',
      text: `Debate started! Topic: ${topic}`,
      side: 'OBSERVER',
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, systemMessage]);
    
    toast({
      title: 'Debate Started',
      description: 'The debate is now active!',
    });
  };

  const handleEndDebate = () => {
    setRoomStatus('completed');
    setDebateEnded(true);
    
    // Add system message
    const systemMessage: ChatMessage = {
      id: `sys_${Date.now()}`,
      senderId: 'system',
      senderName: 'System',
      text: 'Debate ended!',
      side: 'OBSERVER',
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, systemMessage]);
    
    toast({
      title: 'Debate Ended',
      description: 'The debate has been completed',
    });
  };

  const saveDebateToHistory = async () => {
    try {
      const debateRecord: HumanDebateRecord = {
        id: currentRoomId,
        roomId: currentRoomId,
        topic,
        hostName: participants.find(p => p.side === 'FOR')?.name || 'Unknown',
        participants: participants.map(p => ({
          id: p.id,
          name: p.name,
          side: p.side || 'OBSERVER',
          joinedAt: p.joinedAt,
          isActive: p.isActive,
          lastSeen: p.lastSeen
        })),
        messages,
        createdAt: new Date().toISOString(),
        endedAt: roomStatus === 'completed' ? new Date().toISOString() : undefined,
        status: roomStatus,
        winner: roomStatus === 'completed' ? 'DRAW' : undefined
      };

      await debateHistoryService.saveDebate(debateRecord);
    } catch (error) {
      console.error('Error saving debate to history:', error);
    }
  };

  const getMessageIcon = (side: string) => {
    switch (side) {
      case 'FOR':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'AGAINST':
        return <Trophy className="h-4 w-4 text-red-600" />;
      case 'OBSERVER':
        return <Eye className="h-4 w-4 text-blue-600" />;
      default:
        return <MessageSquare className="h-4 w-4 text-gray-600" />;
    }
  };

  const getMessageStyles = (side: string, isCurrentUser: boolean) => {
    const baseStyles = 'max-w-[85%] rounded-2xl px-5 py-4 relative';
    
    if (isCurrentUser) {
      return `${baseStyles} bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg ml-auto`;
    }
    
    switch (side) {
      case 'FOR':
        return `${baseStyles} bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg`;
      case 'AGAINST':
        return `${baseStyles} bg-gradient-to-br from-red-500 to-red-600 text-white shadow-lg`;
      case 'OBSERVER':
        return `${baseStyles} bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg`;
      default:
        return `${baseStyles} bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-md`;
    }
  };

  const renderRoomStatus = () => {
    if (!currentRoomId) {
      return (
        <Card className="mb-4 border-dashed border-blue-300 bg-blue-50">
          <CardContent className="pt-4 pb-4">
            <div className="flex items-center mb-3">
              <Users className="h-5 w-5 text-blue-600 mr-2" />
              <h3 className="font-semibold text-blue-800">Human Debate Room</h3>
            </div>
            
            <div className="text-sm text-blue-700 mb-4">
              Create a debate room and invite opponents, or join an existing room.
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Button 
                className="flex-1" 
                variant="outline" 
                onClick={handleCreateRoom}
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Create Room
              </Button>
              
              <Button 
                className="flex-1" 
                variant="outline" 
                onClick={() => setIsJoinDialogOpen(true)}
              >
                <LogIn className="h-4 w-4 mr-2" />
                Join Room
              </Button>
            </div>
          </CardContent>
        </Card>
      );
    }

    return (
      <Card className="mb-4 border-dashed border-yellow-300 bg-yellow-50">
        <CardContent className="pt-4 pb-2">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center">
              <Users className="h-5 w-5 text-yellow-600 mr-2" />
              <h3 className="font-semibold text-yellow-800">
                {isRoomHost ? 'Your Room' : 'Joined Room'}
              </h3>
            </div>
            <Badge 
              variant={roomStatus === 'active' ? 'default' : 'outline'}
              className={roomStatus === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
            >
              {roomStatus === 'active' ? 'Debate Active' : 'Waiting for participants...'}
            </Badge>
          </div>
          
          <div className="text-sm text-yellow-600 mb-2">
            Room ID: <span className="font-mono font-bold">{currentRoomId}</span>
            <Button 
              size="sm" 
              variant="ghost" 
              className="h-6 w-6 p-0 ml-2" 
              onClick={copyRoomId}
            >
              <Copy className="h-3 w-3" />
            </Button>
          </div>
          
          <div className="text-xs text-yellow-600">
            {participants.length} participant{participants.length !== 1 ? 's' : ''} • 
            {participants.filter(p => p.side === 'FOR').length} FOR • 
            {participants.filter(p => p.side === 'AGAINST').length} AGAINST • 
            {participants.filter(p => p.side === 'OBSERVER').length} Observer{participants.filter(p => p.side === 'OBSERVER').length !== 1 ? 's' : ''}
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderRoleSelection = () => {
    if (selectedSide) return null;

    return (
      <Card className="mb-4 border-2 border-yellow-300 bg-yellow-50">
        <CardContent className="pt-4 pb-4">
          <h4 className="font-semibold text-yellow-800 mb-3 text-center">Choose Your Role</h4>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              className="flex-1" 
              onClick={() => selectSide('FOR')}
              variant="outline"
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Join FOR
            </Button>
            <Button 
              className="flex-1" 
              onClick={() => selectSide('AGAINST')}
              variant="outline"
            >
              <Trophy className="h-4 w-4 mr-2" />
              Join AGAINST
            </Button>
            <Button 
              className="flex-1" 
              onClick={() => selectSide('OBSERVER')}
              variant="outline"
            >
              <Eye className="h-4 w-4 mr-2" />
              Observe Only
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderMessages = () => (
    <div className="space-y-4">
      {messages.map((message) => {
        const isCurrentUser = message.senderId === currentUser?.id;
        return (
          <div
            key={message.id}
            className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
          >
            <div className={getMessageStyles(message.side, isCurrentUser)}>
              <div className="flex items-center space-x-2 mb-2">
                {getMessageIcon(message.side)}
                <span className="text-sm font-bold opacity-90">
                  {message.senderName}
                </span>
                <span className="text-xs opacity-75">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p className="text-sm leading-relaxed">
                {message.text}
              </p>
            </div>
          </div>
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );

  const renderParticipants = () => (
    <div className="space-y-2">
      <h4 className="font-semibold text-gray-900 mb-3">Participants</h4>
      
      {participants.filter(p => p.side === 'FOR').length > 0 && (
        <div className="mb-3">
          <h5 className="text-sm font-medium text-green-700 mb-2">FOR the motion</h5>
          {participants
            .filter(p => p.side === 'FOR')
            .map(participant => (
              <div key={participant.id} className="flex items-center space-x-2 mb-1">
                <CheckCircle className="h-3 w-3 text-green-600" />
                <span className="text-sm">{participant.name}</span>
                {participant.id === currentUser?.id && (
                  <Badge variant="outline" className="text-xs">You</Badge>
                )}
              </div>
            ))}
        </div>
      )}
      
      {participants.filter(p => p.side === 'AGAINST').length > 0 && (
        <div className="mb-3">
          <h5 className="text-sm font-medium text-red-700 mb-2">AGAINST the motion</h5>
          {participants
            .filter(p => p.side === 'AGAINST')
            .map(participant => (
              <div key={participant.id} className="flex items-center space-x-2 mb-1">
                <Trophy className="h-3 w-3 text-red-600" />
                <span className="text-sm">{participant.name}</span>
                {participant.id === currentUser?.id && (
                  <Badge variant="outline" className="text-xs">You</Badge>
                )}
              </div>
            ))}
        </div>
      )}
      
      {participants.filter(p => p.side === 'OBSERVER').length > 0 && (
        <div>
          <h5 className="text-sm font-medium text-blue-700 mb-2">Observers</h5>
          {participants
            .filter(p => p.side === 'OBSERVER')
            .map(participant => (
              <div key={participant.id} className="flex items-center space-x-2 mb-1">
                <Eye className="h-3 w-3 text-blue-600" />
                <span className="text-sm">{participant.name}</span>
                {participant.id === currentUser?.id && (
                  <Badge variant="outline" className="text-xs">You</Badge>
                )}
              </div>
            ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={onExit} className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Exit Room</span>
              </Button>
              <div className="flex items-center space-x-2">
                <Trophy className="h-6 w-6 text-indigo-600" />
                <h1 className="text-xl font-semibold text-gray-900">
                  Human Debate Room
                </h1>
              </div>
              <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200">
                {roomStatus === 'active' ? 'Live' : 'Waiting'}
              </Badge>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600">
                  {participants.length} participant{participants.length !== 1 ? 's' : ''}
                </span>
              </div>
              {currentRoomId && (
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setShowVideoPanel(!showVideoPanel)}
                >
                  <Video className="h-4 w-4 mr-2" />
                  {showVideoPanel ? 'Hide Video' : 'Show Video'}
                </Button>
              )}
            </div>
          </div>
          
          <div className="flex-1">
            <p className="text-sm text-gray-600 font-medium mb-2">
              Topic: {topic}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Participants */}
          <div className="lg:col-span-1">
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-indigo-600" />
                  <span>Participants</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {renderParticipants()}
              </CardContent>
            </Card>
          </div>

          {/* Main Content - Messages */}
          <div className="lg:col-span-3">
            {renderRoomStatus()}
            {renderRoleSelection()}
            
            {/* Video Panel */}
            {showVideoPanel && currentRoomId && (
              <Card className="card-shadow mb-4">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Video className="h-5 w-5 text-blue-600" />
                    <span>Video Conference</span>
                    <Badge variant="outline" className="text-xs">
                      Room: {currentRoomId.slice(-6)}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-64">
                    {/* Local Video */}
                    <div className="relative bg-gray-900 rounded-lg overflow-hidden">
                      {isCameraOn && localStream ? (
                        <video
                          ref={localVideoRef}
                          autoPlay
                          playsInline
                          muted
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <div className="text-center text-white">
                            <CameraOff className="h-12 w-12 mx-auto mb-2 opacity-50" />
                            <p className="text-sm opacity-75">Camera Off</p>
                          </div>
                        </div>
                      )}
                      
                      {/* Local Video Overlay */}
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-green-500 text-white text-xs">
                          You ({selectedSide || 'Unknown'})
                        </Badge>
                      </div>
                    </div>

                    {/* Remote Video */}
                    <div className="relative bg-gray-900 rounded-lg overflow-hidden">
                      {remoteStream ? (
                        <video
                          ref={remoteVideoRef}
                          autoPlay
                          playsInline
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <div className="text-center text-white">
                            <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
                            <p className="text-sm opacity-75">Waiting for opponent...</p>
                          </div>
                        </div>
                      )}
                      
                      {/* Remote Video Overlay */}
                      {remoteStream && (
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-red-500 text-white text-xs">
                            Opponent
                          </Badge>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Video Controls */}
                  <div className="flex items-center justify-center space-x-4 mt-4">
                    <Button
                      variant={isCameraOn ? "default" : "outline"}
                      size="sm"
                      onClick={toggleCamera}
                    >
                      {isCameraOn ? <CameraOff className="h-4 w-4 mr-2" /> : <Camera className="h-4 w-4 mr-2" />}
                      {isCameraOn ? 'Turn Off Camera' : 'Turn On Camera'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
            
            <Card className="card-shadow">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="h-5 w-5 text-indigo-600" />
                    <span>Debate Messages</span>
                  </div>
                  {isRoomHost && roomStatus === 'waiting' && participants.length >= 2 && (
                    <Button onClick={handleStartDebate} size="sm">
                      Start Debate
                    </Button>
                  )}
                  {roomStatus === 'active' && (
                    <Button onClick={handleEndDebate} size="sm" variant="destructive">
                      End Debate
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96 overflow-y-auto mb-4 p-4 bg-gray-50 rounded-lg">
                  {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center">
                      <MessageSquare className="h-16 w-16 text-gray-300 mb-4" />
                      <h3 className="text-lg font-semibold text-gray-500 mb-2">
                        No messages yet
                      </h3>
                      <p className="text-sm text-gray-400">
                        Start the debate to see messages here
                      </p>
                    </div>
                  ) : (
                    renderMessages()
                  )}
                </div>
                
                {selectedSide && roomStatus === 'active' && (
                  <div className="flex space-x-2">
                    <Textarea
                      value={currentMessage}
                      onChange={(e) => setCurrentMessage(e.target.value)}
                      placeholder={`Send a message as ${selectedSide}...`}
                      className="flex-1"
                      onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                    />
                    <Button onClick={handleSendMessage} disabled={!currentMessage.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Join Room Dialog */}
      <Dialog open={isJoinDialogOpen} onOpenChange={setIsJoinDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Join Debate Room</DialogTitle>
            <DialogDescription>
              Enter the room ID provided by the host to join the debate.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder="Enter Room ID"
              value={joinRoomId}
              onChange={(e) => setJoinRoomId(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsJoinDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleJoinRoom}>
              Join Room
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default HumanDebateRoom; 