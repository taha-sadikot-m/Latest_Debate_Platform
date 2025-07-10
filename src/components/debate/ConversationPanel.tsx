
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, User, Bot, CheckCircle, Zap } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface Message {
  id: string;
  type: 'user' | 'gabbar-ai' | 'system';
  text: string;
  timestamp: Date;
  confidence?: number;
}

interface ConversationPanelProps {
  messages: Message[];
  showAI?: boolean;
}

const ConversationPanel = ({ messages, showAI = true }: ConversationPanelProps) => {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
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
          {showAI && (
            <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200 text-xs">
              AI Enabled
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="flex-1 p-0">
        <ScrollArea className="h-[400px] px-6">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <MessageSquare className="h-16 w-16 text-gray-300 mb-6" />
              <h3 className="text-xl font-semibold text-gray-500 mb-3">
                Start Your Debate
              </h3>
              <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
                Click "Start Speaking" below to begin your conversation
                {showAI ? ' with Gabbar AI' : ' with your opponent'}
              </p>
            </div>
          ) : (
            <div className="space-y-6 pb-4">
              {messages.slice(0, 10).map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-5 py-4 relative ${
                      message.type === 'user'
                        ? 'bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg'
                        : message.type === 'gabbar-ai'
                        ? 'bg-gradient-to-br from-purple-600 to-purple-700 text-white shadow-xl border-2 border-purple-400'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-md'
                    }`}
                  >
                    {/* Message Header */}
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="flex items-center space-x-2">
                        {message.type === 'user' ? (
                          <User className="h-4 w-4" />
                        ) : message.type === 'gabbar-ai' ? (
                          <div className="flex items-center space-x-1">
                            <Zap className="h-4 w-4" />
                            <Bot className="h-4 w-4" />
                          </div>
                        ) : (
                          <MessageSquare className="h-4 w-4" />
                        )}
                        
                        <span className="text-sm font-bold opacity-90">
                          {message.type === 'user' ? 'You' : 
                           message.type === 'gabbar-ai' ? 'Gabbar AI' : 'System'}
                        </span>
                      </div>
                      
                      <span className="text-xs opacity-75 font-medium">
                        {formatTime(message.timestamp)}
                      </span>

                      {message.confidence && (
                        <div className="flex items-center space-x-1 bg-white/20 rounded-full px-2 py-1">
                          <CheckCircle className="h-3 w-3" />
                          <span className="text-xs font-bold">
                            {message.confidence}%
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Message Content */}
                    <p className={`text-sm leading-relaxed ${
                      message.type === 'gabbar-ai' 
                        ? 'font-bold text-white drop-shadow-sm' 
                        : 'font-medium'
                    }`}>
                      {message.text}
                    </p>

                    {/* Gabbar AI Special Styling */}
                    {message.type === 'gabbar-ai' && (
                      <div className="mt-4 pt-3 border-t border-purple-400/40">
                        <Badge className="bg-yellow-400 text-black text-xs font-bold px-3 py-1">
                          🤖 AI OPPONENT
                        </Badge>
                      </div>
                    )}

                    {/* Message Tail */}
                    {message.type === 'user' && (
                      <div className="absolute -bottom-1 -right-1 w-0 h-0 border-l-8 border-l-indigo-600 border-t-8 border-t-transparent"></div>
                    )}
                    {message.type === 'gabbar-ai' && (
                      <div className="absolute -bottom-1 -left-1 w-0 h-0 border-r-8 border-r-purple-700 border-t-8 border-t-transparent"></div>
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
