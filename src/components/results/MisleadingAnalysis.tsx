import React from 'react';
import { MisleadingReason } from '../../types';
import { AlertTriangle, AlertOctagon, CheckCircle2, ShieldAlert, Sparkles } from 'lucide-react';

interface MisleadingAnalysisProps {
  reasons: MisleadingReason[];
  verdict: string;
}

export const MisleadingAnalysis: React.FC<MisleadingAnalysisProps> = ({ reasons, verdict }) => {
  if (verdict === 'LIKELY_TRUE' && reasons.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-7">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </span>
          <h3 className="text-base font-bold text-slate-900">
            Misleading Patterns Assessment
          </h3>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed bg-emerald-50/50 p-4 rounded-xl border border-emerald-200/60">
          No deceitful rhetoric, out-of-context manipulation, or fabricated statistics were detected. The submitted text accurately reflects verified public records.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-7">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100">
        <span className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
          <AlertOctagon className="w-4 h-4" />
        </span>
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Why This Claim Is Misleading
          </h3>
          <p className="text-xs text-slate-500">
            Identified misinformation tactics and structural distortions
          </p>
        </div>
      </div>

      {/* Misleading patterns list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {reasons.map((r, idx) => (
          <div
            key={r.id || idx}
            className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-rose-700 uppercase tracking-wider mb-1.5">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                <span>{r.type}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {r.description}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
