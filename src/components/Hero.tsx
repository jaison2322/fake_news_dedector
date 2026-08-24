import React from 'react';
import { ShieldCheck, ArrowRight, Sparkles, CheckCircle2, AlertTriangle, XCircle, Search, Layers, FileText, Database, GitCommit, CheckCheck } from 'lucide-react';
import { ViewMode } from '../types';

interface HeroProps {
  onStartFactCheck: () => void;
  onViewHowItWorks: () => void;
  onSelectSample: (text: string, url?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartFactCheck, onViewHowItWorks, onSelectSample }) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 border-b border-slate-200/60 bg-gradient-to-b from-white via-slate-50/50 to-slate-100/40">
      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-tr from-brand-200/30 via-indigo-100/40 to-transparent blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Content Header */}
        <div className="max-w-3xl mx-auto text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 border border-brand-200/80 text-brand-700 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-600 animate-pulse" />
            <span>Next-Gen Truth Verification Platform</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15] mb-6">
            Know What’s True.{' '}
            <span className="bg-gradient-to-r from-brand-600 via-indigo-600 to-brand-700 bg-clip-text text-transparent">
              Verify Before You Share.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto font-normal">
            AI-powered news verification that analyzes claims, cross-references primary evidence, and generates clear, source-backed neutral corrections.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={onStartFactCheck}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-98 text-white font-semibold text-base shadow-lg shadow-brand-600/25 transition-all"
            >
              <Search className="w-5 h-5 text-brand-200" />
              <span>Check a News Story</span>
              <ArrowRight className="w-4 h-4 ml-0.5" />
            </button>

            <button
              onClick={onViewHowItWorks}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 active:scale-98 text-slate-700 border border-slate-300/90 font-semibold text-base shadow-sm transition-all"
            >
              <span>How It Works</span>
            </button>
          </div>

        </div>

        {/* Verification Pipeline Diagram: News -> AI Analysis -> Evidence -> Verified Result */}
        <div className="mt-4 max-w-5xl mx-auto">
          <div className="bg-white/95 rounded-2xl border border-slate-200/90 p-5 sm:p-8 shadow-card backdrop-blur-sm">
            <div className="text-center mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                End-to-End Verification Pipeline
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
              
              {/* Step 1 */}
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-50/80 border border-slate-200/60 hover:border-brand-300 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 mb-3 group-hover:scale-110 transition-transform shadow-sm">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-[11px] font-bold text-brand-600 uppercase tracking-wider">Step 1</span>
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">News Input</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Paste any claim, article excerpt, social post, or source URL.
                </p>
              </div>

              {/* Step 2 */}
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-50/80 border border-slate-200/60 hover:border-brand-300 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 mb-3 group-hover:scale-110 transition-transform shadow-sm">
                  <Layers className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">Step 2</span>
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">AI Claim Extraction</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Deconstructs complex articles into testable, atomic claims.
                </p>
              </div>

              {/* Step 3 */}
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-50/80 border border-slate-200/60 hover:border-brand-300 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-violet-50 border border-violet-200 flex items-center justify-center text-violet-600 mb-3 group-hover:scale-110 transition-transform shadow-sm">
                  <Database className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-[11px] font-bold text-violet-600 uppercase tracking-wider">Step 3</span>
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Evidence Matching</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Cross-checks against academic, governmental, and wire registries.
                </p>
              </div>

              {/* Step 4 */}
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/80 hover:border-emerald-400 transition-all group">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700 mb-3 group-hover:scale-110 transition-transform shadow-sm">
                  <CheckCheck className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">Step 4</span>
                </div>
                <h3 className="font-bold text-slate-900 text-sm mb-1">Verified Truth</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Calibrated verdict, neutral correction, and cited evidence.
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Quick Sample Claims for Instant Try */}
        <div className="mt-10 max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Try a Quick Fact-Check Example:
            </span>
            <span className="text-xs text-brand-600 font-medium hidden sm:inline">
              Click to load & analyze instantly
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            
            <button
              onClick={() => onSelectSample('Scientists have discovered a new planet that supports human life without space suits 20 light-years away.', 'https://astronomy-viral-news.example.com')}
              className="text-left p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand-400 hover:shadow-subtle transition-all group"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span className="text-xs font-bold text-slate-800 group-hover:text-brand-600 transition-colors">
                  Exoplanet Habitability Claim
                </span>
              </div>
              <p className="text-xs text-slate-500 line-clamp-2">
                "Scientists have discovered a new planet that supports human life 20 light-years away..."
              </p>
            </button>

            <button
              onClick={() => onSelectSample('Government announces free MacBook and Dell laptops for every registered college student via emergency education portal.', 'http://student-laptop-subsidy.net')}
              className="text-left p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand-400 hover:shadow-subtle transition-all group"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span className="text-xs font-bold text-slate-800 group-hover:text-brand-600 transition-colors">
                  Free Student Laptop Scheme
                </span>
              </div>
              <p className="text-xs text-slate-500 line-clamp-2">
                "Government announces free laptops for every college student if they claim before midnight..."
              </p>
            </button>

            <button
              onClick={() => onSelectSample('Physicists achieve net energy gain in controlled nuclear fusion experiment at Lawrence Livermore National Laboratory.', 'https://energy.gov/fusion-ignition')}
              className="text-left p-3.5 rounded-xl bg-white border border-slate-200 hover:border-brand-400 hover:shadow-subtle transition-all group"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs font-bold text-slate-800 group-hover:text-brand-600 transition-colors">
                  Nuclear Fusion Breakthrough
                </span>
              </div>
              <p className="text-xs text-slate-500 line-clamp-2">
                "Physicists confirm net energy gain in controlled fusion experiment at National Laboratory..."
              </p>
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};
