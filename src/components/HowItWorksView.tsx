import React from 'react';
import { HelpCircle, ShieldCheck, CheckCircle2, AlertOctagon, Scale, BookOpen, Layers, Sparkles, ArrowRight } from 'lucide-react';

interface HowItWorksViewProps {
  onStartCheck: () => void;
}

export const HowItWorksView: React.FC<HowItWorksViewProps> = ({ onStartCheck }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider mb-4">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Verification Methodology & Standards</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          How TruthLens AI Verifies the Truth
        </h2>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          TruthLens AI is engineered to evaluate news claims through rigorous empirical cross-referencing rather than relying on stylistic heuristics alone.
        </p>
      </div>

      {/* The 6-Stage Pipeline */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8">
        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <Layers className="w-5 h-5 text-brand-600" />
          The 6-Stage Verification Pipeline
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-bold text-brand-600 uppercase tracking-wider mb-1.5">
              <span>01 • Input Validation & Ingestion</span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Content Ingestion & URL Fetching</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cleans submitted text, isolates author claims, and fetches accessible metadata if a source URL is provided.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1.5">
              <span>02 • Atomic Claim Extraction</span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Claim Isolation & Deconstruction</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Separates complex paragraphs into testable, discrete empirical statements for granular evaluation.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-bold text-violet-600 uppercase tracking-wider mb-1.5">
              <span>03 • Primary Source Cross-Referencing</span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Evidence Matching & Discovery</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cross-checks assertions against peer-reviewed journals, government archives, regulatory agencies, and wire registries.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1.5">
              <span>04 • Credibility & Consensus Tiering</span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Source Reliability Evaluation</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Applies a strict tiering rubric that prioritizes primary research, institutional records, and non-partisan news archives.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1.5">
              <span>05 • Distortion Pattern Recognition</span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Misinformation Taxonomy Analysis</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Detects patterns such as fabricated statistics, out-of-context quotes, outdated timeline framing, or institution spoofing.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-2 text-xs font-bold text-brand-600 uppercase tracking-wider mb-1.5">
              <span>06 • Neutral Synthesis Generation</span>
            </div>
            <h4 className="font-bold text-slate-900 text-sm mb-1">Evidence-Backed Correction</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Synthesizes an objective, neutral version of the news, clearly distinguishing verified facts from ongoing uncertainties.
            </p>
          </div>

        </div>
      </div>

      {/* Safety and Accuracy Pillars */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-8">
        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          Our Safety & Accuracy Guarantees
        </h3>

        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-0.5">Never Fabricate Sources or Quotes</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                TruthLens AI does not invent fictitious journals, phantom citations, or imaginary press releases.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-0.5">Calibrated Confidence vs Absolute Certainty</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Evidence strength is communicated transparently. We never claim 100% certainty unless an irrefutable empirical consensus exists.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200/70">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-0.5">Clear Separation of Fact vs Uncertainty</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                If evidence is missing or contested, we state "Unable to verify this claim with sufficient evidence" rather than guessing.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-gradient-to-r from-brand-700 to-indigo-800 rounded-2xl p-8 text-white text-center shadow-lg">
        <h3 className="text-2xl font-bold mb-2">Ready to verify a news claim?</h3>
        <p className="text-sm text-brand-100 max-w-lg mx-auto mb-6">
          Paste any headline, article excerpt, or social post to test against our verification engine.
        </p>
        <button
          onClick={onStartCheck}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-brand-800 font-bold text-sm shadow-md transition-all active:scale-95"
        >
          <span>Start a Fact Check</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
