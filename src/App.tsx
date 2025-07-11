import React from 'react';
import { VoiceChatBot } from './components/VoiceChatBot';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <VoiceChatBot />
    </div>
  );
};

export default App;
