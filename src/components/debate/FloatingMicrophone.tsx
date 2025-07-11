
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Radio, Volume2 } from 'lucide-react';

interface FloatingMicrophoneProps {
  isRecording: boolean;
  onStartRecording: () => void;
  onStopRecording: () => void;
  disabled?: boolean;
}

const FloatingMicrophone = ({ 
  isRecording, 
  onStartRecording, 
  onStopRecording, 
  disabled = false 
}: FloatingMicrophoneProps) => {
  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
      <div className="relative">
        {/* Floating Action Button */}
        <Button
          size="lg"
          disabled={disabled}
          onClick={isRecording ? onStopRecording : onStartRecording}
          className={`w-16 h-16 rounded-full shadow-2xl transition-all duration-300 ${
            isRecording 
              ? 'bg-gradient-to-br from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 animate-pulse scale-110 shadow-red-500/50' 
              : disabled 
              ? 'bg-gray-400 cursor-not-allowed shadow-gray-400/30'
              : 'bg-gradient-to-br from-indigo-500 via-purple-500 to-indigo-600 hover:from-indigo-600 hover:via-purple-600 hover:to-indigo-700 hover:scale-105 shadow-indigo-500/30'
          }`}
        >
          {isRecording ? (
            <MicOff className="h-6 w-6 text-white" />
          ) : (
            <Mic className="h-6 w-6 text-white" />
          )}
        </Button>

        {/* Recording Animation Ring */}
        {isRecording && (
          <div className="absolute inset-0 rounded-full border-4 border-red-400 animate-ping opacity-75"></div>
        )}

        {/* Status Tooltip */}
        {isRecording && (
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 bg-black/80 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap backdrop-blur-sm">
            <div className="flex items-center space-x-2">
              <Radio className="h-3 w-3 text-red-400 animate-pulse" />
              <span className="font-medium">Recording...</span>
            </div>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-black/80"></div>
          </div>
        )}

        {/* Disabled State Tooltip */}
        {disabled && !isRecording && (
          <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 bg-black/80 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap backdrop-blur-sm">
            <span>Wait for your turn</span>
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-black/80"></div>
          </div>
        )}

        {/* Pulsing Glow Effect for Active State */}
        {!disabled && !isRecording && (
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 opacity-20 animate-pulse"></div>
        )}
      </div>
    </div>
  );
};

export default FloatingMicrophone;
