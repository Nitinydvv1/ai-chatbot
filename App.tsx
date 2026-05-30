
import React from 'react';
import Chatbot from './components/Chatbot';
import OrbitBackground from './components/OrbitBackground';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 md:p-8 overflow-hidden">
      <OrbitBackground />
      
      {/* Container with responsive height and glassmorphism constraint */}
      <div className="w-full h-[calc(100vh-4rem)] md:h-[850px] flex items-center justify-center z-10 animate-float">
        <Chatbot />
      </div>

      {/* Subtle branding or footer */}
      <footer className="mt-4 text-indigo-400/40 text-[10px] uppercase tracking-[0.2em] z-10 select-none">
        Powered by Gemini 3 Neural Engine
      </footer>
    </div>
  );
};

export default App;
