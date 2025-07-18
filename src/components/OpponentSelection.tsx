// @ts-nocheck
import React from 'react';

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
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Select Opponent</h1>
      <p className="mb-4">Topic: {topic.title}</p>
      <div className="space-y-4">
        <button 
          onClick={() => onOpponentSelect('ai')}
          className="block w-full p-4 bg-blue-500 text-white rounded"
        >
          Debate AI
        </button>
        <button 
          onClick={() => onOpponentSelect('1v1')}
          className="block w-full p-4 bg-green-500 text-white rounded"
        >
          1v1 Human
        </button>
        <button 
          onClick={() => onOpponentSelect('mun')}
          className="block w-full p-4 bg-purple-500 text-white rounded"
        >
          MUN Session
        </button>
      </div>
      <button onClick={onBack} className="mt-4 p-2 bg-gray-500 text-white rounded">
        Back
      </button>
    </div>
  );
};

export default OpponentSelection;