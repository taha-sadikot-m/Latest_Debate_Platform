
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface PublicSpeakingActivitiesProps {
  onBack: () => void;
}

const PublicSpeakingActivities = ({ onBack }: PublicSpeakingActivitiesProps) => {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">🎤 Public Speaking Activities</h1>
        <p className="text-gray-600">Practice your speaking skills with various exercises</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white border rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold mb-4">📖 JAM (Just A Minute)</h3>
          <p className="text-gray-600 mb-4">Speak on a topic for exactly one minute</p>
          <Button className="w-full">Start JAM</Button>
        </div>

        <div className="bg-white border rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold mb-4">💬 Group Discussion</h3>
          <p className="text-gray-600 mb-4">Practice group discussion skills</p>
          <Button className="w-full">Join GD</Button>
        </div>

        <div className="bg-white border rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold mb-4">🎭 Best Manager</h3>
          <p className="text-gray-600 mb-4">Leadership and decision-making exercise</p>
          <Button className="w-full">Start Exercise</Button>
        </div>

        <div className="bg-white border rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold mb-4">🚢 Shipwreck</h3>
          <p className="text-gray-600 mb-4">Survival scenario discussion</p>
          <Button className="w-full">Begin Scenario</Button>
        </div>

        <div className="bg-white border rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold mb-4">📺 Ad-Zap</h3>
          <p className="text-gray-600 mb-4">Create and present advertisements</p>
          <Button className="w-full">Create Ad</Button>
        </div>
      </div>

      <div className="text-center">
        <Button variant="outline" onClick={onBack}>
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
};

export default PublicSpeakingActivities;
