import React from 'react';
import { BookOpen, Star, ShieldCheck, Globe, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

interface SourcesDirectoryViewProps {
  onStartCheck: () => void;
}

export const SourcesDirectoryView: React.FC<SourcesDirectoryViewProps> = ({ onStartCheck }) => {
  const tiers = [
    {
      tier: 'Tier 1: Primary Scientific, Space & Sovereign Institutions',
      rating: '★★★★★ Highest Reliability',
      badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
      description: 'Primary space agencies, peer-reviewed scientific journals, and sovereign databases with direct instrumentation data.',
      examples: ['ISRO & NASA Telemetry Registries', 'PubMed / National Institutes of Health (NIH)', 'Nature / Science / Physical Review Letters', 'Press Information Bureau (PIB) India']
    },
    {
      tier: 'Tier 2: Official Government & Statutory Registries',
      rating: '★★★★★ High Reliability',
      badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      description: 'Official legislation, central banks, public health authorities, and consumer protection regulators.',
      examples: ['Reserve Bank of India (RBI)', 'Official Journal of the European Union (EUR-Lex)', 'Food & Drug Administration (FDA)', 'WHO International Health Guidelines']
    },
    {
      tier: 'Tier 3: Tier-1 Verified National Press & Primary News Wires',
      rating: '★★★★★ High Reliability',
      badgeClass: 'bg-emerald-50 text-emerald-900 border-emerald-300',
      description: 'Major national newspapers of record and primary syndicated wire services operating under accredited editorial councils.',
      examples: ['The Times of India (indiatimes.com)', 'The Hindu & Hindu BusinessLine', 'Press Trust of India (PTI)', 'Reuters & Associated Press (AP)', 'BBC News & The Indian Express']
    },
    {
      tier: 'Tier 4: General News & Digital Media Publications',
      rating: '★★★★☆ Moderate Reliability',
      badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
      description: 'Standard journalistic media publications. Used for secondary contextual verification and cross-outlet reporting checks.',
      examples: ['Regional news portals', 'Specialized technology magazines', 'Broadcast journalistic blogs']
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider mb-4">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Source Credibility Rubric</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
          Evidence Hierarchy & Source Standards
        </h2>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          How TruthLens AI categorizes, verifies, and weighs information to ensure factual integrity.
        </p>
      </div>

      {/* Tiers List */}
      <div className="space-y-4">
        {tiers.map((t, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-7 hover:border-brand-200 transition-all"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className={`text-xs font-bold px-3 py-1 rounded-full border ${t.badgeClass}`}>
                {t.tier}
              </span>
              <span className="text-xs font-bold text-amber-500 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {t.rating}
              </span>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              {t.description}
            </p>

            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Key Institutional Examples:
              </div>
              <div className="flex flex-wrap gap-2">
                {t.examples.map((ex, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700 text-xs font-medium"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Exclusion Policy */}
      <div className="bg-rose-50/70 rounded-2xl border border-rose-200/80 p-6 sm:p-7">
        <div className="flex items-center gap-2 mb-3 text-rose-800 font-bold text-base">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
          <span>Excluded as Valid Corroborating Evidence</span>
        </div>
        <p className="text-xs sm:text-sm text-rose-900/80 leading-relaxed">
          Anonymous social-media posts (e.g. viral X threads, uncredited TikTok audio, Reddit text posts) and unmonitored blogs are treated exclusively as <em>claims under investigation</em>, never as verified evidentiary sources.
        </p>
      </div>

    </div>
  );
};
