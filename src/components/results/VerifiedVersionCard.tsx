import React, { useState } from 'react';
import { Copy, Check, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { VerdictType } from '../../types';

interface VerifiedVersionCardProps {
  correctedNews: string;
  verdict?: VerdictType;
  whatIsActuallyKnown?: string;
}

export const VerifiedVersionCard: React.FC<VerifiedVersionCardProps> = ({
  correctedNews,
  verdict,
  whatIsActuallyKnown
}) => {
  const [copied, setCopied] = useState(false);

  const isFalseOrMisleading = verdict !== 'LIKELY_TRUE';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(correctedNews);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  return (
    <div className={`rounded-2xl border-2 shadow-card p-6 sm:p-7 relative overflow-hidden transition-all ${
      isFalseOrMisleading 
        ? 'bg-gradient-to-b from-white to-emerald-50/30 border-emerald-300' 
        : 'bg-white border-brand-200'
    }`}>
      
      {/* Top decorative accent strip */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-brand-600" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center shadow-sm">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                {isFalseOrMisleading ? 'The Real & Truth Content (Verified Version)' : 'Verified Truthful Content'}
              </h3>
              <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                Accurate Evidence
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {isFalseOrMisleading 
                ? 'Objective, source-backed factual version of what is actually proven true' 
                : 'Confirmed by primary documentation and official releases'}
            </p>
          </div>
        </div>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 transition-all active:scale-95 shadow-sm"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700 font-bold">Copied to Clipboard!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Verified Truth</span>
            </>
          )}
        </button>
      </div>

      {/* Subheading: What the evidence actually shows */}
      <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
        <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
        <span>What the evidence and reliable records show:</span>
      </div>

      {/* Clean Verified Article Text */}
      <div className="bg-white rounded-xl p-5 sm:p-6 border border-emerald-200/90 text-slate-800 text-sm sm:text-base leading-relaxed font-normal shadow-sm">
        {correctedNews}
      </div>

      {/* Quick Key Takeaway / Actually Known Point */}
      {whatIsActuallyKnown && whatIsActuallyKnown !== correctedNews && (
        <div className="mt-3.5 p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs sm:text-sm text-emerald-900 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold text-emerald-950">Core Verified Fact: </strong>
            <span>{whatIsActuallyKnown}</span>
          </div>
        </div>
      )}

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
        <span>Verified with non-sensational, neutral phrasing</span>
        <span>Cross-referenced against authoritative scientific & primary registries</span>
      </div>

    </div>
  );
};
