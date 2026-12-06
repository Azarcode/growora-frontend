'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  MessageCircleMore,
  X,
  Send,
  Loader2,
  Sparkles,
  ChevronDown,
  RotateCcw,
} from 'lucide-react';
import { axiosInstance } from '@/lib/api';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const INITIAL_SUGGESTIONS = [
  'What services does Growora offer?',
  'How to setup a Free Zone company?',
  'What are the UAE Golden Visa requirements?',
  'Document attestation & PRO services',
];

function renderMessageText(content: string) {
  const parts = content.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={index} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const clean = part.replace(/\*/g, '');
    return <span key={index}>{clean}</span>;
  });
}

export function GroworaChatbot() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Hello! I am Growora AI, your corporate assistant for UAE business setup, document attestation, and PRO services. How can I help you today?',
      timestamp: 'Just now',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setHasOpenedOnce(true);
      setShowTooltip(false);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (userText?: string) => {
    const textToSend = (userText || input).trim();
    if (!textToSend || isLoading) return;

    const userMessage: ChatMessage = {
      id: `usr_${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Map previous messages as context history
      const history = messages
        .filter((m) => m.id !== 'welcome')
        .slice(-6)
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const res = await axiosInstance.post('/chat', {
        message: textToSend,
        history,
      });

      const replyContent =
        res.data?.response ||
        'I am here to assist with Growora services and UAE business setup. Please feel free to ask your question.';

      const botMessage: ChatMessage = {
        id: `bot_${Date.now()}`,
        role: 'assistant',
        content: replyContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err: any) {
      const errMsg =
        err?.response?.data?.message ||
        'Unable to process your request right now. Please try again or reach out to sales@groworauae.com.';

      const botErrorMessage: ChatMessage = {
        id: `err_${Date.now()}`,
        role: 'assistant',
        content: `Sorry, ${errMsg}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botErrorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content:
          'Hello! I am Growora AI, your corporate assistant for UAE business setup, document attestation, and PRO services. How can I help you today?',
        timestamp: 'Just now',
      },
    ]);
  };

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 font-poppins">
      {/* ── TOOLTIP BUBBLE (Displayed before initial open) ── */}
      {!isOpen && showTooltip && !hasOpenedOnce && (
        <div className="absolute bottom-16 right-0 mb-2 w-64 max-w-[calc(100vw-32px)] p-3.5 bg-white rounded-2xl shadow-xl border border-slate-200/90 text-slate-800 text-xs animate-in fade-in slide-in-from-bottom-2 duration-300">
          <button
            onClick={() => setShowTooltip(false)}
            aria-label="Dismiss tooltip"
            className="absolute top-2 right-2 text-slate-400 hover:text-slate-600"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 text-[#001254]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-slate-900">Have questions?</p>
              <p className="text-slate-500 mt-0.5 leading-snug">
                Ask Growora AI about UAE company setup, visas, and services!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── CHAT WINDOW DRAWER ── */}
      {isOpen && (
        <div className="mb-2 sm:mb-3 w-[calc(100vw-32px)] sm:w-[410px] h-[520px] max-h-[82vh] bg-white rounded-3xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="bg-[#001254] text-white p-3.5 sm:p-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 flex items-center justify-center p-1 border border-white/20 shrink-0">
                <Image
                  src="/chatbot.png"
                  alt="Growora AI"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-[#001254] rounded-full" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="text-xs sm:text-sm font-bold tracking-tight truncate">Growora AI</h3>
                  <span className="text-[9px] sm:text-[10px] px-1.5 py-0.2 rounded-full bg-blue-400/20 text-blue-200 font-medium">
                    Corporate Assistant
                  </span>
                </div>
                <p className="text-[10px] sm:text-[11px] text-blue-200/80 leading-none mt-0.5 truncate">
                  UAE Services &amp; Company Setup
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleResetChat}
                title="Restart conversation"
                className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Minimize chat"
                className="p-1.5 rounded-lg text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-50/50 text-xs sm:text-sm">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0 p-0.5">
                      <Image
                        src="/chatbot.png"
                        alt="Growora AI"
                        width={24}
                        height={24}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] px-4 py-2.5 rounded-2xl shadow-xs leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#001254] text-white rounded-br-xs'
                        : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs'
                    }`}
                  >
                    {isUser ? msg.content : renderMessageText(msg.content)}
                    <div
                      className={`text-[9px] mt-1 text-right ${
                        isUser ? 'text-blue-200/70' : 'text-slate-400'
                      }`}
                    >
                      {msg.timestamp}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Suggestions Chips (shown if only welcome message) */}
            {messages.length === 1 && (
              <div className="pt-2 space-y-1.5">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-1">
                  Suggested Questions
                </p>
                <div className="flex flex-col gap-1.5">
                  {INITIAL_SUGGESTIONS.map((suggestion, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(suggestion)}
                      className="text-left px-3 py-2 rounded-xl bg-white hover:bg-blue-50 border border-slate-200/80 hover:border-blue-200 text-slate-700 text-xs font-medium transition-colors shadow-2xs"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex items-center gap-2 text-slate-400 text-xs">
                <div className="w-7 h-7 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0 p-0.5">
                  <Image
                    src="/chatbot.png"
                    alt="Growora AI"
                    width={24}
                    height={24}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="bg-white border border-slate-200 px-3 py-2 rounded-2xl rounded-bl-xs shadow-2xs text-slate-500 italic flex items-center gap-1.5">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#001254]" />
                  <span>Growora AI is typing...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-white border-t border-slate-100 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Growora services..."
                disabled={isLoading}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-base sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#001254] focus:border-transparent transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim() || isLoading}
                className="w-10 h-10 rounded-xl bg-[#001254] hover:bg-[#001c7d] disabled:opacity-40 text-white flex items-center justify-center shrink-0 shadow-sm transition-all cursor-pointer disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </form>
            <p className="text-[10px] text-slate-400 text-center mt-1.5 leading-tight">
              Strictly focused on Growora UAE business setup &amp; corporate services.
            </p>
          </div>
        </div>
      )}

      {/* ── FLOATING LAUNCHER BUTTON ── */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close chat' : 'Open Growora AI chat'}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#001254] hover:bg-[#001c7d] text-white shadow-xl shadow-[#001254]/30 hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer p-2.5"
      >
        {/* Pulsing Aura ring */}
        <span className="absolute -inset-1 rounded-full bg-blue-600/20 animate-ping pointer-events-none group-hover:hidden" />

        {isOpen ? (
          <X className="w-6 h-6 transition-transform group-hover:rotate-90 duration-200" />
        ) : (
          <div className="w-full h-full relative flex items-center justify-center">
            <Image
              src="/chatbot.png"
              alt="Growora AI"
              width={42}
              height={42}
              className="w-full h-full object-contain transition-transform group-hover:scale-110 duration-200"
            />
          </div>
        )}
      </button>
    </div>
  );
}
