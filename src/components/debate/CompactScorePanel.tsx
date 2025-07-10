
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, TrendingUp, Brain, MessageCircle, Zap, Target } from 'lucide-react';

interface ScoreData {
  creativity: number;
  fluency: number;
  grammar: number;
  confidence: number;
  overall: number;
}

interface CompactScorePanelProps {
  scores: ScoreData;
}

const CompactScorePanel = ({ scores }: CompactScorePanelProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getProgressColor = (score: number) => {
    if (score >= 90) return 'stroke-green-500';
    if (score >= 75) return 'stroke-blue-500';
    if (score >= 60) return 'stroke-yellow-500';
    return 'stroke-red-500';
  };

  const scoreItems = [
    { label: 'Creativity', value: scores.creativity, icon: Brain },
    { label: 'Fluency', value: scores.fluency, icon: MessageCircle },
    { label: 'Grammar', value: scores.grammar, icon: Zap },
    { label: 'Confidence', value: scores.confidence, icon: Target },
  ];

  const CircularProgress = ({ value, size = 40 }: { value: number; size?: number }) => {
    const radius = (size - 6) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDasharray = `${(value / 100) * circumference} ${circumference}`;

    return (
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="transform -rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            className="text-gray-200 dark:text-gray-700"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
            strokeDasharray={strokeDasharray}
            className={`transition-all duration-500 ${getProgressColor(value)}`}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-xs font-bold ${getScoreColor(value)}`}>
            {value}
          </span>
        </div>
      </div>
    );
  };

  return (
    <Card className="w-full card-shadow-lg border-0 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl">
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Trophy className="h-5 w-5 text-yellow-600" />
            <span className="font-bold text-gray-900 dark:text-white">Live Scores</span>
          </div>
          <Badge 
            className={`text-lg font-bold px-3 py-1 ${getScoreColor(scores.overall)} bg-transparent border-2`}
            style={{ 
              borderColor: scores.overall >= 90 ? '#16a34a' : 
                         scores.overall >= 75 ? '#2563eb' : 
                         scores.overall >= 60 ? '#ca8a04' : '#dc2626'
            }}
          >
            {scores.overall}
          </Badge>
        </div>

        {/* Score Grid - Horizontal layout for better space usage */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          {scoreItems.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center p-2 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 rounded-lg transition-all duration-300 hover:shadow-md"
            >
              <div className="flex items-center justify-center mb-2">
                <CircularProgress value={item.value} size={32} />
              </div>
              
              <div className="flex items-center space-x-1 mb-1">
                <item.icon className="h-3 w-3 text-indigo-600" />
                <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Overall Performance - Compact horizontal layout */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-lg p-3 border border-indigo-200 dark:border-indigo-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <CircularProgress value={scores.overall} size={36} />
              <div>
                <span className="text-sm font-bold text-indigo-900 dark:text-indigo-100">
                  Overall Performance
                </span>
                <div className="flex items-center space-x-1 mt-1">
                  <TrendingUp className="h-3 w-3 text-green-500" />
                  <span className="text-xs text-green-600 font-medium">+3%</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                Excellent
              </Badge>
              <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Live</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CompactScorePanel;
