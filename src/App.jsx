import React, { useState } from 'react';
import './App.css';
import ElectionTimeline from './components/ElectionTimeline';
import ChatbotAssistant from './components/ChatbotAssistant';
import { Vote, Moon, Sun, Menu, X } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileTab, setMobileTab] = useState('timeline');

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-white flex flex-col transition-colors duration-300"
           style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif" }}>

        {/* Navbar */}
        <header className="flex-shrink-0 h-14 flex items-center justify-between px-6 border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md sticky top-0 z-50">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-md shadow-violet-200 dark:shadow-violet-900/40">
              <Vote className="w-4.5 h-4.5 text-white" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-base font-extrabold tracking-tight text-gray-900 dark:text-white">Election</span>
              <span className="text-base font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-500">Navigator</span>
            </div>
            <span className="hidden sm:inline ml-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-300 border border-violet-200 dark:border-violet-700">
              2024
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile Tab Toggle */}
            <div className="flex sm:hidden gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
              <button
                onClick={() => setMobileTab('timeline')}
                className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${mobileTab === 'timeline' ? 'bg-white dark:bg-gray-700 text-violet-600 shadow-sm' : 'text-gray-500'}`}
              >
                Timeline
              </button>
              <button
                onClick={() => setMobileTab('chat')}
                className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${mobileTab === 'chat' ? 'bg-white dark:bg-gray-700 text-violet-600 shadow-sm' : 'text-gray-500'}`}
              >
                AI Chat
              </button>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              title="Toggle dark mode"
              className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-violet-600 dark:hover:text-violet-400 hover:border-violet-300 dark:hover:border-violet-600 transition-all duration-200"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Gradient accent strip */}
        <div className="h-0.5 bg-gradient-to-r from-violet-500 via-indigo-500 to-blue-500 flex-shrink-0" />

        {/* Main Layout */}
        <main className="flex-1 flex overflow-hidden">
          {/* Left Panel — Election Timeline (60%) */}
          <div className={`w-full sm:w-3/5 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden flex flex-col
            ${mobileTab === 'chat' ? 'hidden sm:flex' : 'flex'}`}>
            <ElectionTimeline darkMode={darkMode} />
          </div>

          {/* Right Panel — Chatbot Assistant (40%) */}
          <div className={`w-full sm:w-2/5 bg-gray-50 dark:bg-gray-950 overflow-hidden flex flex-col
            ${mobileTab === 'timeline' ? 'hidden sm:flex' : 'flex'}`}>
            <ChatbotAssistant darkMode={darkMode} />
          </div>
        </main>

        {/* Footer */}
        <footer className="flex-shrink-0 h-9 flex items-center justify-center gap-2 border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-6">
          <span className="text-[11px] text-gray-400 dark:text-gray-600">
            Election Navigator © 2024 — Powered by AI
          </span>
          <span className="text-gray-300 dark:text-gray-700">•</span>
          <span className="text-[11px] text-gray-400 dark:text-gray-600">For informational purposes only</span>
        </footer>
      </div>
    </div>
  );
}

export default App;
