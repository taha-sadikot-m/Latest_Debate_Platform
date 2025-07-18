
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface ScoresTokensProps {
  userTokens: number;
  onBack: () => void;
}

const ScoresTokens = ({ userTokens, onBack }: ScoresTokensProps) => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">🏆 Your Scores & Tokens</h1>
        <p className="text-gray-600">Track your debate performance and rewards</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-6 text-center">
          <h3 className="text-2xl font-bold text-yellow-800 mb-2">Current Tokens</h3>
          <p className="text-4xl font-bold text-yellow-600">{userTokens}</p>
        </div>

        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-center">
          <h3 className="text-2xl font-bold text-blue-800 mb-2">Debates Won</h3>
          <p className="text-4xl font-bold text-blue-600">12</p>
        </div>
      </div>

      <div className="bg-white border rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Recent Performance</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span>Climate Change Debate</span>
            <span className="font-bold text-green-600">Won - 25 tokens</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span>AI Ethics Discussion</span>
            <span className="font-bold text-red-600">Lost - 5 tokens</span>
          </div>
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

export default ScoresTokens;
