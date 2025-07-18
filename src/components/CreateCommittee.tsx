
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface CreateCommitteeProps {
  onBack: () => void;
}

const CreateCommittee = ({ onBack }: CreateCommitteeProps) => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Create Debate Room</h1>
        <p className="text-gray-600">Set up your custom debate session</p>
      </div>

      <div className="bg-white border rounded-lg p-6">
        <p className="text-center text-gray-500">Room creation feature coming soon!</p>
      </div>

      <div className="text-center">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
      </div>
    </div>
  );
};

export default CreateCommittee;
