
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface DifficultySelectionProps {
  onDifficultySelect: (difficulty: 'Easy' | 'Medium' | 'Hard', theme: string) => void;
  onBack: () => void;
}

const DifficultySelection = ({ onDifficultySelect, onBack }: DifficultySelectionProps) => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Challenge</h1>
        <p className="text-gray-600">Select difficulty level and theme for your debate</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold text-green-800 mb-4">Easy</h3>
          <p className="text-green-600 mb-4">Perfect for beginners</p>
          <Button onClick={() => onDifficultySelect('Easy', 'General')} className="w-full">
            Start Easy
          </Button>
        </div>

        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold text-yellow-800 mb-4">Medium</h3>
          <p className="text-yellow-600 mb-4">For intermediate debaters</p>
          <Button onClick={() => onDifficultySelect('Medium', 'General')} className="w-full">
            Choose Medium
          </Button>
        </div>

        <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold text-red-800 mb-4">Hard</h3>
          <p className="text-red-600 mb-4">For advanced debaters</p>
          <Button onClick={() => onDifficultySelect('Hard', 'General')} className="w-full">
            Take Challenge
          </Button>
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

export default DifficultySelection;
