
import React, { useState } from 'react';
import { MessageContent, Role } from '../types';
import { UserIcon, BotIcon, CopyIcon, CheckIcon } from '../constants.tsx';

interface MessageProps {
  message: MessageContent;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.role === Role.USER;
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (copied) return;
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`flex w-full mb-8 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-xl shadow-lg border transition-all ${
          isUser 
            ? 'bg-indigo-600 border-indigo-400/30 text-white ml-4' 
            : 'bg-white/5 border-white/10 text-indigo-400 mr-4'
        }`}>
          {isUser ? <UserIcon /> : <BotIcon />}
        </div>

        {/* Bubble Container */}
        <div className="flex flex-col">
          <div className={`relative group px-5 py-4 rounded-3xl text-[14px] leading-relaxed shadow-xl backdrop-blur-md border transition-all ${
            isUser 
              ? 'bg-indigo-600 text-white rounded-tr-none border-indigo-400/20 shadow-indigo-500/10' 
              : 'bg-white/5 text-white/90 rounded-tl-none border-white/10'
          }`}>
            {/* Copy Button */}
            <button 
              onClick={handleCopy}
              className={`absolute top-2 right-2 p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100 ${
                copied ? 'text-green-400 opacity-100 bg-white/20' : 'text-white/40 hover:text-white/80'
              }`}
              title="Copy to clipboard"
            >
              {copied ? <CheckIcon /> : <CopyIcon />}
            </button>

            <p className={`whitespace-pre-wrap font-medium ${!isUser ? 'pr-6' : 'pr-6'}`}>
              {message.text}
            </p>
          </div>
          <span className={`text-[10px] mt-2 font-bold uppercase tracking-widest text-white/20 ${isUser ? 'text-right' : 'text-left'}`}>
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Message;
