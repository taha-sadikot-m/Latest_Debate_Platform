
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface Topic {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  category: string;
  timeEstimate: string;
  theme: string;
  aiArguments: {
    pro: string[];
    con: string[];
  };
}

interface OpponentSelectionProps {
  topic: Topic;
  onOpponentSelect: (type: 'ai' | '1v1' | 'mun') => void;
  onBack: () => void;
}

const OpponentSelection = ({ topic, onOpponentSelect, onBack }: OpponentSelectionProps) => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Opponent</h1>
        <p className="text-gray-600">Topic: {topic.title}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold text-blue-800 mb-4">🤖 AI Opponent</h3>
          <p className="text-blue-600 mb-4">Debate against our advanced AI</p>
          <Button onClick={() => onOpponentSelect('ai')} className="w-full">
            Challenge AI
          </Button>
        </div>

        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold text-green-800 mb-4">👥 Human 1v1</h3>
          <p className="text-green-600 mb-4">Debate against another person</p>
          <Button onClick={() => onOpponentSelect('1v1')} className="w-full">
            Find Opponent
          </Button>
        </div>

        <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold text-purple-800 mb-4">🌍 MUN Mode</h3>
          <p className="text-purple-600 mb-4">Model United Nations</p>
          <Button onClick={() => onOpponentSelect('mun')} className="w-full">
            Join MUN
          </Button>
        </div>
      </div>

      <div className="text-center">
        <Button variant="outline" onClick={onBack}>
          Back to Topics
        </Button>
      </div>
    </div>
  );
};

export default OpponentSelection;
