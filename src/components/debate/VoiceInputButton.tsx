
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Mic, MicOff, Radio } from 'lucide-react';

interface VoiceInputButtonProps {
  isRecording: boolean;
  onStartRecording: () => void;
  onStopRecording: () => void;
  disabled?: boolean;
}

const VoiceInputButton = ({ 
  isRecording, 
  onStartRecording, 
  onStopRecording, 
  disabled = false 
}: VoiceInputButtonProps) => {
  return (
    <Card className="card-shadow border-0 bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg">
      <CardContent className="p-6">
        <div className="flex flex-col items-center space-y-4">
          {/* Main Recording Button */}
          <Button
            size="lg"
            disabled={disabled}
            onClick={isRecording ? onStopRecording : onStartRecording}
            className={`w-24 h-24 rounded-full text-white font-semibold transition-all duration-300 ${
              isRecording 
                ? 'bg-red-500 hover:bg-red-600 animate-pulse shadow-lg shadow-red-500/50' 
                : disabled 
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 shadow-lg hover:shadow-xl hover:scale-105'
            }`}
          >
            {isRecording ? (
              <MicOff className="h-8 w-8" />
            ) : (
              <Mic className="h-8 w-8" />
            )}
          </Button>

          {/* Recording Status */}
          <div className="text-center space-y-2">
            {isRecording ? (
              <div className="flex items-center justify-center space-x-2">
                <Radio className="h-4 w-4 text-red-500 animate-pulse" />
                <span className="text-sm font-medium text-red-600 dark:text-red-400">
                  Recording... Click to stop
                </span>
              </div>
            ) : (
              <div>
                <p className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                  🎤 Start Speaking
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {disabled 
                    ? 'Wait for your turn to speak' 
                    : 'Click the button and speak your argument'
                  }
                </p>
              </div>
            )}
          </div>

          {/* Waveform Animation */}
          {isRecording && (
            <div className="flex items-center justify-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-indigo-500 rounded-full animate-pulse"
                  style={{
                    height: `${Math.random() * 20 + 10}px`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: '0.5s'
                  }}
                />
              ))}
            </div>
          )}

          {/* Instructions */}
          <div className="text-center text-xs text-gray-500 dark:text-gray-400 max-w-sm">
            <p>Your speech will be transcribed in real-time using advanced STT technology</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default VoiceInputButton;
