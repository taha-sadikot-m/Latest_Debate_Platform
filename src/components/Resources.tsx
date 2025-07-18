
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface ResourcesProps {
  onBack: () => void;
}

const Resources = ({ onBack }: ResourcesProps) => {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">📚 Learning Resources</h1>
        <p className="text-gray-600">Improve your debate skills with these resources</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">🧾 Instructional Pages</h3>
          <ul className="space-y-2">
            <li>• Debate Rules (UNA-USA or Indian Parliamentary)</li>
            <li>• What is a POI and how to respond</li>
            <li>• What makes a strong argument</li>
            <li>• Sample Opening Statement formats</li>
          </ul>
        </div>

        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">🎥 Learning Zone Content</h3>
          <ul className="space-y-2">
            <li>• Greta Thunberg UN Speech</li>
            <li>• Obama Debate Highlights</li>
            <li>• Indian Parliament debates</li>
            <li>• "5 Ways to Win Any Argument"</li>
          </ul>
        </div>

        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">🎮 Game Mechanics</h3>
          <ul className="space-y-2">
            <li>• Blitz Debate (3 mins vs AI)</li>
            <li>• Full Debate (3 rounds, 5 mins each)</li>
            <li>• Extempore (Random topic, 1 minute prep)</li>
            <li>• Themed Gauntlet</li>
          </ul>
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

export default Resources;
