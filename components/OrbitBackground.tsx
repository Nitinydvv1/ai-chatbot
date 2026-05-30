
import React from 'react';

const OrbitBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 w-full h-full bg-[#020617] overflow-hidden -z-10 select-none pointer-events-none">
      {/* Central Core Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-900/20 blur-[120px] rounded-full animate-pulse-glow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-600/10 blur-[80px] rounded-full" />

      {/* Outer Orbit (Slowest) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-white/[0.03] rounded-full animate-orbit" style={{ animationDuration: '60s' }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-indigo-400/40 rounded-full blur-[1px] shadow-[0_0_10px_rgba(129,140,248,0.5)]" />
        <div className="absolute bottom-1/4 right-0 w-1.5 h-1.5 bg-blue-400/30 rounded-full blur-[1px]" />
      </div>

      {/* Middle Orbit (Reverse) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/[0.05] rounded-full animate-orbit-reverse" style={{ animationDuration: '45s' }}>
        <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-indigo-500/50 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.6)]" />
        <div className="absolute top-0 left-1/4 w-1 h-1 bg-white/20 rounded-full" />
      </div>

      {/* Inner Orbit (Faster) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-indigo-500/10 rounded-full animate-orbit" style={{ animationDuration: '25s' }}>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-blue-400/60 rounded-full shadow-[0_0_12px_rgba(96,165,250,0.7)]" />
      </div>

      {/* Subtle Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]" 
        style={{ 
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '50px 50px' 
        }} 
      />
    </div>
  );
};

export default OrbitBackground;
