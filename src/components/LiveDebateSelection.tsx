
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface LiveDebateSelectionProps {
  onFormatSelect: (format: '1v1' | '3v3', language: string) => void;
  onBack: () => void;
}

const LiveDebateSelection = ({ onFormatSelect, onBack }: LiveDebateSelectionProps) => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Live Debate Selection</h1>
        <p className="text-gray-600">Choose your debate format</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold mb-4">1v1 Debate</h3>
          <Button onClick={() => onFormatSelect('1v1', 'English')} className="w-full">
            Join 1v1
          </Button>
        </div>

        <div className="bg-white border rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold mb-4">3v3 Team Debate</h3>
          <Button onClick={() => onFormatSelect('3v3', 'English')} className="w-full">
            Join 3v3
          </Button>
        </div>
      </div>

      <div className="text-center">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
      </div>
    </div>
  );
};

export default LiveDebateSelection;
