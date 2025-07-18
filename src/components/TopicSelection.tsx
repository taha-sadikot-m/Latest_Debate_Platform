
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

interface TopicSelectionProps {
  difficulty: 'Easy' | 'Medium' | 'Hard';
  theme: string;
  onTopicSelect: (topic: Topic) => void;
  onBack: () => void;
}

const TopicSelection = ({ difficulty, theme, onTopicSelect, onBack }: TopicSelectionProps) => {
  const mockTopics: Topic[] = [
    {
      id: '1',
      title: 'Should social media be regulated?',
      description: 'Debate about government regulation of social media platforms',
      difficulty,
      category: 'Technology',
      timeEstimate: '15 minutes',
      theme,
      aiArguments: {
        pro: ['Prevents misinformation spread'],
        con: ['Freedom of speech concerns']
      }
    }
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Topic</h1>
        <p className="text-gray-600">Select a debate topic for {difficulty} level</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockTopics.map((topic) => (
          <div key={topic.id} className="bg-white border rounded-lg p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{topic.title}</h3>
            <p className="text-gray-600 mb-4">{topic.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">{topic.timeEstimate}</span>
              <Button onClick={() => onTopicSelect(topic)}>
                Select Topic
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Button variant="outline" onClick={onBack}>
          Back to Difficulty
        </Button>
      </div>
    </div>
  );
};

export default TopicSelection;
