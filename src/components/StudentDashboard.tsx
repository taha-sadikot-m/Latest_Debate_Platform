
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface StudentDashboardProps {
  userTokens: number;
  onStartDebate: () => void;
  onDebateLive: () => void;
  onJoinMUN: () => void;
  onCreateDebateRoom: () => void;
  onViewEvents: () => void;
  onResources: () => void;
  onViewTokens: () => void;
  onPublicSpeaking: () => void;
  onDebatesHub: () => void;
}

const StudentDashboard = ({ 
  userTokens, 
  onStartDebate, 
  onDebateLive,
  onJoinMUN, 
  onCreateDebateRoom, 
  onViewEvents, 
  onResources, 
  onViewTokens,
  onPublicSpeaking,
  onDebatesHub
}: StudentDashboardProps) => {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold text-gray-900">Welcome to MyDebate.AI</h1>
        <p className="text-gray-600">Enhance your debate skills with AI-powered tools and live competitions</p>
        
        <div className="flex justify-center">
          <div className="bg-indigo-50 border-2 border-indigo-200 rounded-lg p-6 cursor-pointer hover:shadow-lg transition-all" onClick={onViewTokens}>
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-indigo-900">{userTokens}</p>
                <p className="text-sm text-indigo-600 font-medium">My Tokens</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Button onClick={onStartDebate} className="h-20 text-lg">
          🎯 Start Debate
        </Button>
        <Button onClick={onDebateLive} className="h-20 text-lg" variant="outline">
          🔴 Debate Live
        </Button>
        <Button onClick={onJoinMUN} className="h-20 text-lg" variant="outline">
          🌍 Join MUN
        </Button>
        <Button onClick={onCreateDebateRoom} className="h-20 text-lg" variant="outline">
          🏛️ Create Room
        </Button>
        <Button onClick={onViewEvents} className="h-20 text-lg" variant="outline">
          🎪 Events
        </Button>
        <Button onClick={onResources} className="h-20 text-lg" variant="outline">
          📚 Resources
        </Button>
        <Button onClick={onPublicSpeaking} className="h-20 text-lg" variant="outline">
          🎤 Public Speaking
        </Button>
        <Button onClick={onDebatesHub} className="h-20 text-lg" variant="outline">
          🏆 Debates Hub
        </Button>
      </div>
    </div>
  );
};

export default StudentDashboard;
