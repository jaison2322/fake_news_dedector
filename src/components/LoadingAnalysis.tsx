import React, { useEffect, useState } from 'react';
import { ShieldCheck, CheckCircle2, Loader2, Sparkles, Database, FileSearch, Scale, FileText } from 'lucide-react';
import { ANALYSIS_STEPS } from '../services/analyzer';

interface LoadingAnalysisProps {
  currentStepIndex: number;
}

export const LoadingAnalysis: React.FC<LoadingAnalysisProps> = ({ currentStepIndex }) => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? '' : prev + '.'));
    }, 400);
    return () => clearInterval(interval);
  }, []);

  const progressPercentage = Math.min(100, Math.round(((currentStepIndex + 1) / ANALYSIS_STEPS.length) * 100));

  const stepIcons = [
    FileText,
    FileSearch,
    Database,
    Scale,
    ShieldCheck,
    Sparkles
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 py-12 sm:py-16 text-center animate-fadeIn">
      
      {/* Radar Pulse Icon */}
      <div className="relative inline-flex items-center justify-center mb-8">
        <div className="w-24 h-24 rounded-3xl bg-brand-50 border border-brand-200/80 flex items-center justify-center text-brand-600 shadow-xl shadow-brand-500/10 relative z-10">
          <ShieldCheck className="w-12 h-12 text-brand-600 animate-pulse" />
        </div>
        <div className="absolute w-32 h-32 rounded-3xl bg-brand-500/10 animate-ping" style={{ animationDuration: '2.5s' }} />
        <div className="absolute w-40 h-40 rounded-full bg-brand-400/5 -z-10" />
      </div>

      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
        Analyzing Content & Verifying Truth{dots}
      </h2>
      <p className="text-sm text-slate-500 max-w-md mx-auto mb-8">
        Querying academic archives, cross-referencing reliable institutions, and evaluating claims against empirical evidence.
      </p>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 rounded-full h-2.5 mb-8 overflow-hidden shadow-inner max-w-md mx-auto">
        <div 
          className="bg-gradient-to-r from-brand-600 via-indigo-600 to-brand-500 h-full rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Checklist Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 text-left max-w-lg mx-auto divide-y divide-slate-100">
        {ANALYSIS_STEPS.map((step, idx) => {
          const Icon = stepIcons[idx] || ShieldCheck;
          const isDone = idx < currentStepIndex;
          const isCurrent = idx === currentStepIndex;

          return (
            <div 
              key={idx} 
              className={`py-3 flex items-center justify-between transition-all duration-300 ${
                isCurrent 
                  ? 'text-brand-700 font-semibold' 
                  : isDone 
                  ? 'text-slate-700 font-medium' 
                  : 'text-slate-400 font-normal opacity-60'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-colors ${
                  isDone 
                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                    : isCurrent 
                    ? 'bg-brand-50 text-brand-600 border border-brand-300 animate-pulse' 
                    : 'bg-slate-100 text-slate-400'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm">
                  {step}
                </span>
              </div>

              <div>
                {isDone && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                )}
                {isCurrent && (
                  <Loader2 className="w-4 h-4 text-brand-600 animate-spin shrink-0" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-[11px] text-slate-400 mt-6 font-medium">
        Adhering to strict non-hallucination protocols • No unverified facts generated
      </p>

    </div>
  );
};
