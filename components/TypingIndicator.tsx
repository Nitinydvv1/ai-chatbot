
import React from 'react';

const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-center space-x-2 px-5 py-4 bg-white/5 border border-white/10 rounded-3xl rounded-tl-none w-max mb-6 backdrop-blur-md">
      <div className="flex space-x-1">
        <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400/60 ml-2">Thinking</span>
    </div>
  );
};

export default TypingIndicator;
