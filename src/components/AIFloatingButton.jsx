import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import AIAssistant from './AIAssistant';

const AIFloatingButton = ({ habits }) => {
  const [showAssistant, setShowAssistant] = useState(false);

  return (
    <>
      {/* Floating AI Button */}
      <button
        onClick={() => setShowAssistant(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl hover:scale-110 transition-all duration-300 z-40 animate-pulse"
        title="Open AI Assistant"
      >
        <Sparkles size={28} />
      </button>

      {/* AI Assistant Modal */}
      {showAssistant && (
        <AIAssistant 
          habits={habits} 
          onClose={() => setShowAssistant(false)} 
        />
      )}
    </>
  );
};

export default AIFloatingButton;