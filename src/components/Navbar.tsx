import React from 'react';
import { ViewMode } from '../types';
import { ShieldCheck, Search, History, BarChart3, HelpCircle, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';

interface NavbarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  savedChecksCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate, savedChecksCount }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-xl sm:text-2xl tracking-tight text-slate-900">
                  Truth<span className="text-brand-600">Lens</span>
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-brand-50 text-brand-700 border border-brand-200 rounded-md">
                  AI
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                Truth Verification & Evidence Platform
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <button
              onClick={() => onNavigate('home')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentView === 'home'
                  ? 'bg-slate-100 text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => onNavigate('fact-check')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                currentView === 'fact-check' || currentView === 'results'
                  ? 'bg-brand-50 text-brand-700 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Search className="w-4 h-4" />
              Fact Check
            </button>

            <button
              onClick={() => onNavigate('how-it-works')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                currentView === 'how-it-works'
                  ? 'bg-slate-100 text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              How It Works
            </button>

            <button
              onClick={() => onNavigate('sources')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                currentView === 'sources'
                  ? 'bg-slate-100 text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Sources
            </button>

            <button
              onClick={() => onNavigate('history')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                currentView === 'history'
                  ? 'bg-slate-100 text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <History className="w-4 h-4" />
              History
              {savedChecksCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 text-[11px] font-semibold bg-slate-200 text-slate-700 rounded-full">
                  {savedChecksCount}
                </span>
              )}
            </button>

            <button
              onClick={() => onNavigate('dashboard')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                currentView === 'dashboard'
                  ? 'bg-slate-100 text-slate-900 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </button>

            <button
              onClick={() => onNavigate('test-suite')}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
                currentView === 'test-suite'
                  ? 'bg-brand-50 text-brand-700 font-semibold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
              title="Automated Accuracy Test Suite"
            >
              <span className="text-[11px] font-mono font-bold px-1.5 py-0.5 bg-slate-200 text-slate-800 rounded">
                Tests
              </span>
            </button>
          </nav>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('fact-check')}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-95 text-white font-medium text-sm shadow-sm shadow-brand-500/30 transition-all"
            >
              <Sparkles className="w-4 h-4 text-brand-200" />
              <span>Start Fact Check</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div className="flex md:hidden items-center justify-between py-2 border-t border-slate-100 overflow-x-auto gap-2 text-xs no-scrollbar">
          <button
            onClick={() => onNavigate('home')}
            className={`px-2.5 py-1.5 rounded-md whitespace-nowrap font-medium ${
              currentView === 'home' ? 'bg-slate-100 text-slate-900 font-semibold' : 'text-slate-600'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('fact-check')}
            className={`px-2.5 py-1.5 rounded-md whitespace-nowrap font-medium ${
              currentView === 'fact-check' || currentView === 'results' ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-slate-600'
            }`}
          >
            Fact Check
          </button>
          <button
            onClick={() => onNavigate('how-it-works')}
            className={`px-2.5 py-1.5 rounded-md whitespace-nowrap font-medium ${
              currentView === 'how-it-works' ? 'bg-slate-100 text-slate-900' : 'text-slate-600'
            }`}
          >
            How It Works
          </button>
          <button
            onClick={() => onNavigate('sources')}
            className={`px-2.5 py-1.5 rounded-md whitespace-nowrap font-medium ${
              currentView === 'sources' ? 'bg-slate-100 text-slate-900' : 'text-slate-600'
            }`}
          >
            Sources
          </button>
          <button
            onClick={() => onNavigate('history')}
            className={`px-2.5 py-1.5 rounded-md whitespace-nowrap font-medium ${
              currentView === 'history' ? 'bg-slate-100 text-slate-900' : 'text-slate-600'
            }`}
          >
            History ({savedChecksCount})
          </button>
          <button
            onClick={() => onNavigate('dashboard')}
            className={`px-2.5 py-1.5 rounded-md whitespace-nowrap font-medium ${
              currentView === 'dashboard' ? 'bg-slate-100 text-slate-900' : 'text-slate-600'
            }`}
          >
            Dashboard
          </button>
        </div>
      </div>
    </header>
  );
};
