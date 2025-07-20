
// @ts-nocheck
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Zap, 
  Target,
  ArrowRight,
  Star
} from 'lucide-react';

interface DifficultySelectionProps {
  onDifficultySelect: (difficulty: 'Easy' | 'Medium' | 'Hard', theme?: string) => void;
  onBack: () => void;
}

const DifficultySelection = ({ onDifficultySelect, onBack }: DifficultySelectionProps) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<'Easy' | 'Medium' | 'Hard' | null>(null);

  const difficulties = [
    {
      level: 'Easy' as const,
      icon: <Star className="h-6 w-6" />,
      description: 'Perfect for beginners',
      details: 'Simple topics, basic arguments, friendly AI',
      color: 'bg-green-100 text-green-700 border-green-200'
    },
    {
      level: 'Medium' as const,
      icon: <Target className="h-6 w-6" />,
      description: 'Balanced challenge',
      details: 'Complex topics, structured arguments, adaptive AI',
      color: 'bg-yellow-100 text-yellow-700 border-yellow-200'
    },
    {
      level: 'Hard' as const,
      icon: <Brain className="h-6 w-6" />,
      description: 'Advanced debaters',
      details: 'Complex topics, expert-level arguments, challenging AI',
      color: 'bg-red-100 text-red-700 border-red-200'
    }
  ];

  const handleDifficultySelect = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
    setSelectedDifficulty(difficulty);
    // Auto-proceed after a short delay for visual feedback
    setTimeout(() => {
      onDifficultySelect(difficulty);
    }, 300);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Choose Your Challenge</h1>
          <p className="text-gray-600">Select your difficulty level to start debating</p>
        </div>
        <Button variant="outline" onClick={onBack}>
          Back to Dashboard
        </Button>
      </div>

      {/* Difficulty Selection */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800">Difficulty Level</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {difficulties.map((difficulty) => (
            <Card 
              key={difficulty.level}
              className={`card-shadow hover:card-shadow-lg transition-all duration-300 cursor-pointer border-2 ${
                selectedDifficulty === difficulty.level 
                  ? 'border-indigo-500 bg-indigo-50' 
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleDifficultySelect(difficulty.level)}
            >
              <CardHeader className="text-center">
                <div className="flex items-center justify-center space-x-2">
                  {difficulty.icon}
                  <CardTitle className="text-lg">{difficulty.level}</CardTitle>
                </div>
                <CardDescription>{difficulty.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 text-center">{difficulty.details}</p>
                <div className="mt-3 text-center">
                  <Badge className={difficulty.color}>{difficulty.level}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

    </div>
  );
};

export default DifficultySelection;
