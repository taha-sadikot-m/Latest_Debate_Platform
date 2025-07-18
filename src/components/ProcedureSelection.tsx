
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface ProcedureSelectionProps {
  onProcedureSelect: (procedureType: 'UNA-USA' | 'Indian Parliamentary') => void;
  onBack: () => void;
}

const ProcedureSelection = ({ onProcedureSelect, onBack }: ProcedureSelectionProps) => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Choose Parliamentary Procedure</h1>
        <p className="text-gray-600">Select the debate format you'd like to use</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold text-blue-800 mb-4">🇺🇸 UNA-USA</h3>
          <p className="text-blue-600 mb-4">United Nations Association format</p>
          <Button onClick={() => onProcedureSelect('UNA-USA')} className="w-full">
            Choose UNA-USA
          </Button>
        </div>

        <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold text-orange-800 mb-4">🇮🇳 Indian Parliamentary</h3>
          <p className="text-orange-600 mb-4">Indian Parliament format</p>
          <Button onClick={() => onProcedureSelect('Indian Parliamentary')} className="w-full">
            Choose Indian Parliamentary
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

export default ProcedureSelection;
