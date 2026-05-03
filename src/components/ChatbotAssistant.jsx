import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Bot,
  Send,
  User,
  Sparkles,
  RotateCcw,
  Vote,
  CalendarDays,
  HelpCircle,
  ChevronRight,
} from 'lucide-react';

// ─── Mock Date Constant ───────────────────────────────────────────────────────
const MOCK_DATE = 'November 5, 2024';
const MOCK_REG_DEADLINE = 'October 15, 2024';

// ─── Keyword Matching Logic (Mock Backend) ────────────────────────────────────
function getMockReply(message) {
  const lower = message.toLowerCase().trim();

  // Keyword group 1: registration / voting eligibility
  if (/register|registr|vote|voting|eligible|eligibility|enroll|signup|sign up/.test(lower)) {
    return {
      text: `To register, you need a **valid government-issued Photo ID** (e.g. Passport or Driver's License) and **proof of address** (e.g. utility bill or bank statement).\n\nThe registration deadline is **${MOCK_REG_DEADLINE}**. You can register online at vote.gov or in person at your nearest election office.`,
      type: 'register',
    };
  }

  // Keyword group 2: dates / timing
  if (/when|date|time|day|schedule|deadline|poll|polling/.test(lower)) {
    return {
      text: `Polling Day is scheduled for **${MOCK_DATE}**! 🗳️\n\nPolls are open from **6:00 AM – 8:00 PM** local time. Make sure to check your designated polling booth in advance — visit vote.gov to find your nearest location.`,
      type: 'date',
    };
  }

  // Keyword group 3: what to bring
  if (/bring|carry|need|require|document|id|proof/.test(lower)) {
    return {
      text: `On voting day, bring:\n\n• **Valid Photo ID** (Passport, Driver's License, or Voter ID Card)\n• **Voter Registration Card** (mailed to you after registration)\n• **Proof of Address** (required in some states)\n\nArriving early is recommended to avoid queues!`,
      type: 'bring',
    };
  }

  // Default fallback
  return {
    text: `I am your **Election Assistant**! 🇺🇸 Here's what I can help you with:\n\n• **How to register** — ask "how do I register?"\n• **Important dates** — ask "when is polling day?"\n• **What to bring** — ask "what do I need on voting day?"\n\nFeel free to ask anything about the 2024 election!`,
    type: 'default',
  };
}

// ─── Suggested Prompts ────────────────────────────────────────────────────────
const SUGGESTED_PROMPTS = [
  { label: 'How do I register?', icon: Vote },
  { label: 'When is polling day?', icon: CalendarDays },
  { label: 'What to bring on voting day?', icon: HelpCircle },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Render **bold** markdown in text
function renderText(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part
  );
}

// Render multi-line with bullet support
function MessageContent({ text }) {
  const lines = text.split('\n');
  return (
    <span className="text-sm leading-relaxed whitespace-pre-line">
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {renderText(line)}
          {i < lines.length - 1 && <br />}
        </React.Fragment>
      ))}
    </span>
  );
}

// ─── Message Bubble ───────────────────────────────────────────────────────────
function MessageBubble({ msg, isLast }) {
  const isBot = msg.role === 'bot';
  return (
    <div
      className={`flex gap-2.5 ${isBot ? 'justify-start' : 'justify-end'} ${isLast ? '' : 'mb-1'}`}
      style={{ animation: 'slideUp 0.25s ease both' }}
    >
      {/* Bot avatar */}
      {isBot && (
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md shadow-violet-200 dark:shadow-violet-900/40">
          <Bot className="w-3.5 h-3.5 text-white" />
        </div>
      )}

      <div className={`flex flex-col ${isBot ? 'items-start' : 'items-end'} max-w-[82%]`}>
        <div
          className={`px-4 py-3 rounded-2xl shadow-sm
            ${isBot
              ? 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 rounded-tl-sm'
              : 'bg-gradient-to-br from-violet-600 to-indigo-600 text-white rounded-tr-sm shadow-violet-200 dark:shadow-violet-900/40'
            }`}
        >
          <MessageContent text={msg.text} />
        </div>
        <span className="text-[10px] text-gray-400 dark:text-gray-600 mt-1 px-1">{msg.time}</span>
      </div>

      {/* User avatar */}
      {!isBot && (
        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-500 to-gray-700 dark:from-gray-600 dark:to-gray-800 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-md">
          <User className="w-3.5 h-3.5 text-white" />
        </div>
      )}
    </div>
  );
}

// ─── Typing Indicator ─────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex gap-2.5 justify-start" style={{ animation: 'slideUp 0.2s ease both' }}>
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-md shadow-violet-200 dark:shadow-violet-900/40">
        <Bot className="w-3.5 h-3.5 text-white" />
      </div>
      <div className="px-4 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl rounded-tl-sm shadow-sm">
        <div className="flex gap-1.5 items-center h-4">
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="w-2 h-2 rounded-full bg-violet-400 inline-block"
              style={{ animation: `bounce 1s ${i * 0.15}s infinite` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
const INITIAL_MESSAGE = {
  id: 0,
  role: 'bot',
  text: `Hello! I am your **Election Assistant**! 🗳️\n\nYou can ask me how to register, important dates, or what to bring on voting day.`,
  time: getTime(),
};

export default function ChatbotAssistant() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // ── Auto-scroll to newest message ──
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // ── Send message ──
  const sendMessage = useCallback((text) => {
    const userText = (text ?? input).trim();
    if (!userText || isTyping) return;

    // Add user message immediately
    const userMsg = { id: Date.now(), role: 'user', text: userText, time: getTime() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate bot thinking delay (600–1100ms)
    const delay = 600 + Math.random() * 500;
    setTimeout(() => {
      const { text: replyText } = getMockReply(userText);
      setMessages(prev => [
        ...prev,
        { id: Date.now() + 1, role: 'bot', text: replyText, time: getTime() },
      ]);
      setIsTyping(false);
    }, delay);
  }, [input, isTyping]);

  // ── Enter key handler ──
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // ── Reset chat ──
  const resetChat = () => {
    setMessages([{ ...INITIAL_MESSAGE, id: Date.now(), time: getTime() }]);
    setInput('');
    setIsTyping(false);
    inputRef.current?.focus();
  };

  return (
    <>
      {/* Inline keyframe animations */}
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); }
          40%            { transform: translateY(-6px); }
        }
        .scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 9999px; }
        .dark .scrollbar-thin::-webkit-scrollbar-thumb { background: #374151; }
      `}</style>

      <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-950 overflow-hidden">

        {/* ── Header ── */}
        <div className="flex-shrink-0 px-5 pt-5 pb-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-200 dark:shadow-violet-900/40">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-gray-900 dark:text-white leading-tight">
                  Election Assistant
                </h2>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    Online · Mock AI
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={resetChat}
              title="Reset conversation"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-violet-400 hover:text-violet-600 dark:hover:border-violet-600 dark:hover:text-violet-400 transition-all duration-200"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* ── Message History ── */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-3 scrollbar-thin">
          {messages.map((msg, i) => (
            <MessageBubble key={msg.id} msg={msg} isLast={i === messages.length - 1} />
          ))}

          {/* Typing indicator */}
          {isTyping && <TypingIndicator />}

          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </div>

        {/* ── Suggested Prompts ── */}
        <div className="flex-shrink-0 px-4 pb-2">
          <p className="text-[10px] font-semibold text-gray-400 dark:text-gray-600 uppercase tracking-wider mb-1.5">
            Quick Questions
          </p>
          <div className="flex flex-col gap-1.5">
            {SUGGESTED_PROMPTS.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => sendMessage(label)}
                disabled={isTyping}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/60 text-left text-xs font-medium text-gray-700 dark:text-gray-300 hover:border-violet-400 dark:hover:border-violet-600 hover:bg-violet-50 dark:hover:bg-violet-900/20 hover:text-violet-700 dark:hover:text-violet-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150 group"
              >
                <span className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
                  {label}
                </span>
                <ChevronRight className="w-3 h-3 text-gray-300 group-hover:text-violet-400 transition-colors" />
              </button>
            ))}
          </div>
        </div>

        {/* ── Input Bar ── */}
        <div className="flex-shrink-0 px-4 pb-5 pt-2">
          <div className="flex items-end gap-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-4 py-3 shadow-sm focus-within:ring-2 focus-within:ring-violet-400 focus-within:border-violet-400 dark:focus-within:border-violet-500 transition-all duration-200">
            <textarea
              ref={inputRef}
              id="chat-input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about registering, dates, or voting…"
              rows={1}
              disabled={isTyping}
              className="flex-1 bg-transparent text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none outline-none leading-relaxed max-h-28 disabled:opacity-50"
            />
            <button
              id="chat-send-btn"
              onClick={() => sendMessage()}
              disabled={!input.trim() || isTyping}
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200
                bg-gradient-to-br from-violet-600 to-indigo-600
                hover:from-violet-700 hover:to-indigo-700
                disabled:opacity-40 disabled:cursor-not-allowed
                text-white shadow-md shadow-violet-200 dark:shadow-violet-900/40
                hover:scale-105 active:scale-95"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <p className="text-[10px] text-center text-gray-400 dark:text-gray-600 mt-2">
            Press <kbd className="px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-700 font-mono text-[10px]">Enter</kbd> to send
            &nbsp;·&nbsp;
            <kbd className="px-1 py-0.5 rounded bg-gray-100 dark:bg-gray-700 font-mono text-[10px]">Shift+Enter</kbd> for new line
          </p>
        </div>
      </div>
    </>
  );
}
