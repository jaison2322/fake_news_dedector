import React from 'react';
import { HelpCircle, AlertCircle, Info } from 'lucide-react';

interface UncertaintiesCardProps {
  uncertainties: string[];
}

export const UncertaintiesCard: React.FC<UncertaintiesCardProps> = ({ uncertainties }) => {
  if (!uncertainties || uncertainties.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-7">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
        <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
          <HelpCircle className="w-4 h-4" />
        </span>
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            What Remains Uncertain
          </h3>
          <p className="text-xs text-slate-500">
            Scientific and investigative boundaries where conclusive empirical proof is still pending
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {uncertainties.map((item, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed"
          >
            <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
            <span>{item}</span>
          </div>
        ))}
      </div>

      <p className="text-[11px] text-slate-400 mt-4 italic">
        * TruthLens AI avoids asserting absolute conclusions where empirical evidence remains ongoing or open.
      </p>

    </div>
  );
};
