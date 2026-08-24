import React from 'react';
import { FactCheckResult } from '../../types';
import { Sparkles, AlertCircle, CheckCircle2, ShieldAlert, BookOpen, Layers } from 'lucide-react';

interface QuickSummaryCardProps {
  factCheck: FactCheckResult;
}

export const QuickSummaryCard: React.FC<QuickSummaryCardProps> = ({ factCheck }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-7">
      
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
        <span className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
          <Sparkles className="w-4 h-4" />
        </span>
        <h3 className="text-base font-bold text-slate-900">
          Executive Fact-Check Summary
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        
        {/* Core Finding / What is Actually Known */}
        <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              What Is Actually Known
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {factCheck.whatIsActuallyKnown}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
            <span>Evidence Strength:</span>
            <span className="font-semibold text-slate-900">{factCheck.evidenceStrength}</span>
          </div>
        </div>

        {/* Main Problem / Vulnerability */}
        <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 mb-2">
              <AlertCircle className="w-4 h-4 text-rose-600" />
              Main Vulnerability or Distortion
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {factCheck.mainProblem}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs text-slate-500">
            <span>Independent Sources Checked:</span>
            <span className="font-semibold text-slate-900">{factCheck.sourcesCheckedCount} Sources</span>
          </div>
        </div>

      </div>

    </div>
  );
};
