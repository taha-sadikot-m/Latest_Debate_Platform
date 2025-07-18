// @ts-nocheck
import React from 'react';

interface DifficultySelectionProps {
  onDifficultySelect: (difficulty: 'Easy' | 'Medium' | 'Hard', theme: string) => void;
  onBack: () => void;
}

const DifficultySelection = ({ onDifficultySelect, onBack }: DifficultySelectionProps) => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Select Difficulty</h1>
      <div className="space-y-4">
        <button 
          onClick={() => onDifficultySelect('Easy', 'General')}
          className="block w-full p-4 bg-green-500 text-white rounded"
        >
          Easy
        </button>
        <button 
          onClick={() => onDifficultySelect('Medium', 'General')}
          className="block w-full p-4 bg-yellow-500 text-white rounded"
        >
          Medium
        </button>
        <button 
          onClick={() => onDifficultySelect('Hard', 'General')}
          className="block w-full p-4 bg-red-500 text-white rounded"
        >
          Hard
        </button>
      </div>
      <button onClick={onBack} className="mt-4 p-2 bg-gray-500 text-white rounded">
        Back
      </button>
    </div>
  );
};

export default DifficultySelection;