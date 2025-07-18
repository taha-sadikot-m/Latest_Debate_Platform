
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface MunCommitteeSelectionProps {
  onCommitteeSelect: (committee: any) => void;
  onJoinLiveSession: (session: any) => void;
  onBack: () => void;
}

const MunCommitteeSelection = ({ onCommitteeSelect, onJoinLiveSession, onBack }: MunCommitteeSelectionProps) => {
  const mockCommittee = { id: '1', name: 'UN Security Council', topic: 'Global Peace' };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">🌍 MUN Committee Selection</h1>
        <p className="text-gray-600">Choose your committee and role</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">UN Security Council</h3>
          <p className="text-gray-600 mb-4">Discuss global security issues</p>
          <Button onClick={() => onCommitteeSelect(mockCommittee)} className="w-full">
            Join Committee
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

export default MunCommitteeSelection;
