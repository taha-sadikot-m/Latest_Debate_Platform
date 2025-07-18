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

interface TopicSelectionProps {
  difficulty: 'Easy' | 'Medium' | 'Hard';
  theme: string;
  onTopicSelect: (topic: Topic) => void;
  onBack: () => void;
}

const TopicSelection = ({ difficulty, theme, onTopicSelect, onBack }: TopicSelectionProps) => {
  const sampleTopic: Topic = {
    id: '1',
    title: 'Sample Topic',
    description: 'A sample debate topic',
    difficulty,
    category: 'General',
    timeEstimate: '30 minutes',
    theme,
    aiArguments: { pro: [], con: [] }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Select Topic ({difficulty})</h1>
      <div className="space-y-4">
        <button 
          onClick={() => onTopicSelect(sampleTopic)}
          className="block w-full p-4 bg-blue-500 text-white rounded text-left"
        >
          <h3 className="font-bold">Sample Topic</h3>
          <p>A sample debate topic for testing</p>
        </button>
      </div>
      <button onClick={onBack} className="mt-4 p-2 bg-gray-500 text-white rounded">
        Back
      </button>
    </div>
  );
};

export default TopicSelection;