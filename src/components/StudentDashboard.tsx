// @ts-nocheck
import React from 'react';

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

const StudentDashboard = ({ userTokens, ...handlers }: StudentDashboardProps) => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Student Dashboard</h1>
      <p>Tokens: {userTokens}</p>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <button onClick={handlers.onStartDebate} className="p-4 bg-blue-500 text-white rounded">
          Start Debate
        </button>
        <button onClick={handlers.onDebateLive} className="p-4 bg-green-500 text-white rounded">
          Debate Live
        </button>
        <button onClick={handlers.onJoinMUN} className="p-4 bg-purple-500 text-white rounded">
          Join MUN
        </button>
        <button onClick={handlers.onPublicSpeaking} className="p-4 bg-orange-500 text-white rounded">
          Public Speaking
        </button>
      </div>
    </div>
  );
};

export default StudentDashboard;