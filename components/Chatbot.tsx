import React, { useState, useRef, useEffect } from "react";
import { MessageContent, Role, ChatState } from "../types";
import { geminiService } from "../services/geminiService";
import { APP_NAME, SendIcon } from "../constants.tsx";
import Message from "./Message";
import TypingIndicator from "./TypingIndicator";

const generateId = () => {
  return Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
};

const Chatbot: React.FC = () => {
  const [chatState, setChatState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    error: null,
  });
  const [input, setInput] = useState("");
  const [needsSetup, setNeedsSetup] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const checkKeyStatus = async () => {
      // @ts-ignore
      if (
        window.aistudio &&
        typeof window.aistudio.hasSelectedApiKey === "function"
      ) {
        // @ts-ignore
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) setNeedsSetup(true);
      }
    };
    checkKeyStatus();
  }, []);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatState.messages, chatState.isLoading]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  const handleSetupKey = async () => {
    // @ts-ignore
    if (
      window.aistudio &&
      typeof window.aistudio.openSelectKey === "function"
    ) {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      setNeedsSetup(false);
      setChatState((prev) => ({ ...prev, error: null }));
    }
  };

  const handleSend = async () => {
    const trimmedInput = input.trim();
    if (!trimmedInput || chatState.isLoading) return;

    const userMessage: MessageContent = {
      id: generateId(),
      role: Role.USER,
      text: trimmedInput,
      timestamp: new Date(),
    };

    const currentHistory = [...chatState.messages];
    setChatState((prev) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null,
    }));
    setInput("");

    try {
      const responseText = await geminiService.sendMessage(
        currentHistory,
        userMessage.text
      );
      const botMessage: MessageContent = {
        id: generateId(),
        role: Role.MODEL,
        text: responseText,
        timestamp: new Date(),
      };
      setChatState((prev) => ({
        ...prev,
        messages: [...prev.messages, botMessage],
        isLoading: false,
      }));
    } catch (err: any) {
      const isAuthError =
        err.message.includes("AUTH_REQUIRED") ||
        err.message.toLowerCase().includes("api key");
      setChatState((prev) => ({
        ...prev,
        isLoading: false,
        error: isAuthError
          ? "System Authentication Failed: Invalid API Key."
          : err.message,
      }));
      if (isAuthError) setNeedsSetup(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0f172a]/80 backdrop-blur-2xl rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden border border-white/10 max-w-4xl mx-auto w-full relative">
      {/* Configuration Overlay */}
      {needsSetup && (
        <div className="absolute inset-0 z-50 bg-[#020617]/90 backdrop-blur-xl flex flex-col items-center justify-center p-12 text-center animate-in fade-in duration-500">
          <div className="w-24 h-24 bg-indigo-600/20 text-indigo-400 rounded-[2.5rem] flex items-center justify-center mb-8 border border-indigo-500/30 shadow-[0_0_50px_rgba(79,70,229,0.3)]">
            <svg
              className="w-12 h-12"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-white mb-4 tracking-tight">
            Access Restricted
          </h2>
          <p className="text-slate-400 text-sm max-w-xs mb-10 leading-relaxed font-medium">
            A valid <span className="text-indigo-400">Gemini API Key</span> is
            required to initialize the neural communication link.
          </p>
          <div className="flex flex-col gap-4 w-full max-w-xs">
            <button
              onClick={handleSetupKey}
              className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-sm hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20 active:scale-95"
            >
              Select API Key
            </button>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              className="text-[10px] text-slate-500 uppercase tracking-[0.3em] hover:text-indigo-400 transition-colors py-2"
            >
              Get Free Key from AI Studio
            </a>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white/[0.03] border-b border-white/10 px-8 py-6 flex items-center justify-between z-10">
        <div className="flex items-center space-x-5">
          <div className="w-12 h-12 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-400 border border-indigo-500/30">
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
          </div>
          <div>
            <h1 className="font-bold text-white text-xl tracking-tight leading-none mb-1">
              chatbot
            </h1>
            <div className="flex items-center text-[10px] text-indigo-400 font-black uppercase tracking-[0.2em]">
              <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2 animate-pulse"></span>
              Online
            </div>
          </div>
        </div>
        <button
          onClick={() =>
            setChatState({ messages: [], isLoading: false, error: null })
          }
          className="p-3 text-slate-500 hover:text-indigo-400 hover:bg-white/5 rounded-2xl transition-all border border-white/5"
          title="Reset"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
        </button>
      </div>

      {/* Chat Messages */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-8 space-y-4 custom-scrollbar bg-black/10"
      >
        {chatState.messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="w-24 h-24 bg-indigo-600/5 text-indigo-500/40 rounded-full flex items-center justify-center border border-indigo-500/10 shadow-inner">
              <svg
                className="w-12 h-12"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                />
              </svg>
            </div>
            <div className="space-y-3">
              <h2 className="text-2xl font-black text-white tracking-tight">
                Hello from ChatBot
              </h2>
              <p className="text-slate-500 text-sm max-w-sm mx-auto font-medium">
                How May I Assist You Today ?
              </p>
            </div>
          </div>
        ) : (
          chatState.messages.map((msg) => (
            <Message key={msg.id} message={msg} />
          ))
        )}

        {chatState.isLoading && <TypingIndicator />}

        {chatState.error && (
          <div className="mx-auto w-full max-w-md bg-red-500/10 border border-red-500/20 text-red-400 p-6 rounded-[2rem] text-xs text-center backdrop-blur-md animate-in zoom-in-95 duration-300">
            <p className="font-black uppercase tracking-[0.3em] mb-2 text-[10px]">
              Critical Error
            </p>
            <p className="opacity-80 font-medium mb-4 leading-relaxed">
              {chatState.error}
            </p>
            <div className="flex justify-center gap-2">
              <button
                onClick={handleSetupKey}
                className="bg-red-500 text-white px-6 py-2 rounded-xl font-bold uppercase tracking-widest text-[9px] hover:bg-red-600 transition-all shadow-lg shadow-red-500/20"
              >
                Refresh Key
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Persistent Input Section */}
      <div className="p-8 bg-[#020617]/40 backdrop-blur-3xl border-t border-white/5">
        <div className="relative flex items-end space-x-4 max-w-4xl mx-auto">
          <div className="flex-1 relative group">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="ask me anything..."
              className="w-full bg-[#1e293b]/50 border border-white/10 rounded-2xl px-6 py-5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all resize-none min-h-[64px] max-h-48 custom-scrollbar leading-relaxed shadow-inner"
              rows={1}
            />
            <div className="absolute right-4 bottom-3 opacity-20 text-[9px] font-bold uppercase tracking-widest text-white pointer-events-none">
              {input.length}/1000
            </div>
          </div>

          <button
            onClick={handleSend}
            disabled={!input.trim() || chatState.isLoading}
            className={`flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center transition-all shadow-2xl ${
              !input.trim() || chatState.isLoading
                ? "bg-slate-800 text-slate-600 border border-white/5 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-500 hover:shadow-indigo-600/40 active:scale-95 border border-indigo-400/30"
            }`}
          >
            <SendIcon />
          </button>
        </div>
        <p className="text-center text-[9px] text-slate-600 font-bold uppercase tracking-[0.4em] mt-6 select-none">
          Secure Session • Gemini Core 3 • V0.9
        </p>
      </div>
    </div>
  );
};

export default Chatbot;
