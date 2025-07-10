
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, User, Bot, CheckCircle } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  type: 'user' | 'gabbar' | 'system';
  text: string;
  timestamp: Date;
  confidence?: number;
}

interface ConversationPanelProps {
  messages: Message[];
}

const ConversationPanel = ({ messages }: ConversationPanelProps) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getConfidenceColor = (confidence?: number) => {
    if (!confidence) return 'text-gray-500';
    if (confidence >= 90) return 'text-green-600';
    if (confidence >= 75) return 'text-blue-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <Card className="flex-1 card-shadow-lg border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center space-x-2">
          <MessageSquare className="h-5 w-5 text-indigo-600" />
          <span>Live Conversation</span>
          <Badge variant="outline" className="bg-indigo-50 text-indigo-700 border-indigo-200 text-xs">
            Real-time STT
          </Badge>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-[400px] px-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <MessageSquare className="h-12 w-12 text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-500 mb-2">
                Start Your Debate
              </h3>
              <p className="text-sm text-gray-400 max-w-sm">
                Click "Start Speaking" below to begin your conversation with Gabbar Singh
              </p>
            </div>
          ) : (
            <div className="space-y-4 pb-4">
              {messages.slice(0, 10).map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      message.type === 'user'
                        ? 'bg-indigo-500 text-white'
                        : message.type === 'gabbar'
                        ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100'
                    } ${message.type === 'gabbar' ? 'border-2 border-red-400' : ''}`}
                  >
                    {/* Message Header */}
                    <div className="flex items-center space-x-2 mb-2">
                      {message.type === 'user' ? (
                        <User className="h-4 w-4" />
                      ) : message.type === 'gabbar' ? (
                        <Bot className="h-4 w-4" />
                      ) : (
                        <MessageSquare className="h-4 w-4" />
                      )}
                      
                      <span className="text-xs font-medium opacity-90">
                        {message.type === 'user' ? 'You' : 
                         message.type === 'gabbar' ? 'Gabbar Singh' : 'System'}
                      </span>
                      
                      <span className="text-xs opacity-75">
                        {formatTime(message.timestamp)}
                      </span>

                      {message.confidence && (
                        <div className="flex items-center space-x-1">
                          <CheckCircle className="h-3 w-3" />
                          <span className="text-xs font-medium">
                            {message.confidence}%
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Message Content */}
                    <p className={`text-sm leading-relaxed ${
                      message.type === 'gabbar' 
                        ? 'font-semibold text-white drop-shadow-sm' 
                        : ''
                    }`}>
                      {message.text}
                    </p>

                    {/* Gabbar Special Styling */}
                    {message.type === 'gabbar' && (
                      <div className="mt-2 pt-2 border-t border-red-400/30">
                        <Badge className="bg-yellow-400 text-black text-xs font-bold">
                          🥸 GABBAR SINGH
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default ConversationPanel;
