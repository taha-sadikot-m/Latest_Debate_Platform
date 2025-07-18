
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface MunArenaProps {
  committee: any;
  liveSession: any;
  onExit: () => void;
  onBackToCommittees: () => void;
}

const MunArena = ({ committee, liveSession, onExit, onBackToCommittees }: MunArenaProps) => {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">🌍 MUN Arena</h1>
        <p className="text-gray-600">
          {committee ? `Committee: ${committee.name}` : 'MUN Session in Progress'}
        </p>
      </div>

      <div className="bg-white border rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Session Details</h3>
        <p className="text-gray-600">MUN simulation is running...</p>
      </div>

      <div className="flex justify-center space-x-4">
        <Button variant="outline" onClick={onBackToCommittees}>
          Back to Committees
        </Button>
        <Button variant="outline" onClick={onExit}>
          Exit Session
        </Button>
      </div>
    </div>
  );
};

export default MunArena;
