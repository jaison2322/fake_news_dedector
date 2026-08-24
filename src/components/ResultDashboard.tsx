import React, { useState, useEffect } from 'react';
import { FactCheckResult } from '../types';
import { VerdictBanner } from './results/VerdictBanner';
import { NewsSummaryCard } from './results/NewsSummaryCard';
import { OriginalClaimCard } from './results/OriginalClaimCard';
import { QuickSummaryCard } from './results/QuickSummaryCard';
import { ClaimBreakdown } from './results/ClaimBreakdown';
import { MisleadingAnalysis } from './results/MisleadingAnalysis';
import { VerifiedVersionCard } from './results/VerifiedVersionCard';
import { EvidenceSources } from './results/EvidenceSources';
import { TimelineCard } from './results/TimelineCard';
import { UncertaintiesCard } from './results/UncertaintiesCard';
import { AskAIFollowUp } from './results/AskAIFollowUp';
import { ExportShareModal } from './results/ExportShareModal';
import { Search, Share2, ArrowLeft, RotateCcw, CheckCircle2, History } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ResultDashboardProps {
  factCheck: FactCheckResult;
  onCheckAnother: () => void;
  onViewHistory: () => void;
}

export const ResultDashboard: React.FC<ResultDashboardProps> = ({
  factCheck,
  onCheckAnother,
  onViewHistory
}) => {
  const [showShareModal, setShowShareModal] = useState(false);

  // Trigger celebratory confetti if the news was verified as likely true
  useEffect(() => {
    if (factCheck.verdict === 'LIKELY_TRUE') {
      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore
      }
    }
  }, [factCheck.verdict]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6 sm:space-y-8 animate-fadeIn">
      
      {/* Top Navigation Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
        <button
          onClick={onCheckAnother}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Check Another Story</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowShareModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-brand-700 bg-brand-50 hover:bg-brand-100 border border-brand-200 transition-colors shadow-sm"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share & Export</span>
          </button>

          <button
            onClick={onViewHistory}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition-colors shadow-sm"
          >
            <History className="w-3.5 h-3.5" />
            <span>History</span>
          </button>
        </div>
      </div>

      {/* 1. Verification Result Banner */}
      <VerdictBanner
        verdict={factCheck.verdict}
        confidence={factCheck.confidence}
        evidenceStrength={factCheck.evidenceStrength}
        summary={factCheck.summary}
        claimsCount={factCheck.claims.length}
        riskMetrics={factCheck.riskMetrics}
        debugInfo={factCheck.debugInfo}
        detectionMeasurements={factCheck.detectionMeasurements}
        corroborationDetails={factCheck.corroborationDetails}
      />

      {/* 2. News Summary According to Verification Results */}
      <NewsSummaryCard factCheck={factCheck} />

      {/* 3. Original Submitted Claim */}
      <OriginalClaimCard
        headline={factCheck.originalHeadline}
        text={factCheck.originalText}
        sourceUrl={factCheck.sourceUrl}
        sourceUrls={factCheck.sourceUrls}
        dateChecked={factCheck.dateChecked}
        claims={factCheck.claims}
        demoBadge={factCheck.demoBadge}
      />

      {/* 4. The Real & Truth Content (Verified Version) */}
      <VerifiedVersionCard
        correctedNews={factCheck.correctedNews}
        verdict={factCheck.verdict}
        whatIsActuallyKnown={factCheck.whatIsActuallyKnown}
      />

      {/* 5. Quick Summary Card */}
      <QuickSummaryCard factCheck={factCheck} />

      {/* 5. Claim-by-Claim Analysis Breakdown */}
      <ClaimBreakdown
        claims={factCheck.claims}
        sources={factCheck.sources}
      />

      {/* 6. Why This Claim Is Misleading (Categorized) */}
      <MisleadingAnalysis
        reasons={factCheck.misleadingReasons}
        verdict={factCheck.verdict}
      />

      {/* 7. Evidence & Sources Directory */}
      <EvidenceSources
        sources={factCheck.sources}
      />

      {/* 8. Chronological Timeline */}
      <TimelineCard
        timeline={factCheck.timeline}
      />

      {/* 9. What Remains Uncertain */}
      <UncertaintiesCard
        uncertainties={factCheck.uncertainties}
      />

      {/* 10. Ask AI Follow-up (Grounded Assistant) */}
      <AskAIFollowUp
        factCheck={factCheck}
      />

      {/* Bottom Sticky-like Action Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 rounded-2xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5">
        <div>
          <h4 className="text-lg font-bold">Have another news claim or headline to verify?</h4>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            TruthLens AI cross-references primary databases in real time to stop misinformation.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onCheckAnother}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-400 text-white font-semibold text-sm shadow-md transition-all active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Check Another Story</span>
          </button>
        </div>
      </div>

      {/* Share & Export Modal */}
      {showShareModal && (
        <ExportShareModal
          factCheck={factCheck}
          onClose={() => setShowShareModal(false)}
        />
      )}

    </div>
  );
};
