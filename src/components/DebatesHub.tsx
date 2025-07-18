
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface DebatesHubProps {
  onBack: () => void;
}

const DebatesHub = ({ onBack }: DebatesHubProps) => {
  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">🏆 Debates Hub</h1>
        <p className="text-gray-600">Explore ongoing and completed debates</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">🔴 Live Debates</h3>
          <div className="space-y-3">
            <div className="p-3 bg-red-50 border border-red-200 rounded">
              <p className="font-medium">Climate Change Policy</p>
              <p className="text-sm text-gray-600">2 participants • 15 min remaining</p>
            </div>
            <div className="p-3 bg-red-50 border border-red-200 rounded">
              <p className="font-medium">AI Ethics in Healthcare</p>
              <p className="text-sm text-gray-600">4 participants • 8 min remaining</p>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">✅ Completed Debates</h3>
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 border border-gray-200 rounded">
              <p className="font-medium">Space Exploration Funding</p>
              <p className="text-sm text-gray-600">Winner: Team A • 45 min duration</p>
            </div>
            <div className="p-3 bg-gray-50 border border-gray-200 rounded">
              <p className="font-medium">Social Media Regulation</p>
              <p className="text-sm text-gray-600">Winner: Team B • 30 min duration</p>
            </div>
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

export default DebatesHub;
