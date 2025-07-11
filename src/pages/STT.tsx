// src/pages/STT.tsx
import React from "react";
import { VoiceChatBot } from "@/components/VoiceChatBot";

const STT: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <VoiceChatBot />
    </div>
  );
};

export default STT;
