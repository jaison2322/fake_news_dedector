import React, { useState } from 'react';
import { VerdictType, RiskMetrics, FactCheckDebugInfo, EvidenceStrength, DetectionMeasurements, CorroborationDetails } from '../../types';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  HelpCircle,
  Shield,
  Info,
  Tag,
  Globe,
  AlertOctagon,
  Flame,
  Calculator,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Terminal,
  Layers,
  Gauge,
  CheckCheck,
  Award
} from 'lucide-react';

interface VerdictBannerProps {
  verdict: VerdictType;
  confidence: number;
  evidenceStrength: EvidenceStrength;
  summary?: string;
  claimsCount?: number;
  riskMetrics?: RiskMetrics;
  debugInfo?: FactCheckDebugInfo;
  detectionMeasurements?: DetectionMeasurements;
  corroborationDetails?: CorroborationDetails;
}

export const VerdictBanner: React.FC<VerdictBannerProps> = ({
  verdict,
  confidence,
  evidenceStrength,
  summary,
  claimsCount = 1,
  riskMetrics,
  debugInfo,
  detectionMeasurements,
  corroborationDetails
}) => {
  const [showHowCalculated, setShowHowCalculated] = useState(false);
  const [showDebugPanel, setShowDebugPanel] = useState(false);
  const [showDetectionMetrics, setShowDetectionMetrics] = useState(true);

  const getVerdictConfig = () => {
    switch (verdict) {
      case 'TRUE':
      case 'LIKELY_TRUE':
        return {
          title: 'TRUE',
          badgeText: 'DIRECTLY VERIFIED',
          subtitle: summary || 'Based on authoritative primary evidence, the claims are directly confirmed by official records.',
          icon: CheckCircle2,
          bgClass: 'bg-emerald-50/95 border-emerald-400 text-emerald-950',
          badgeClass: 'bg-emerald-600 text-white shadow-emerald-500/20',
          iconColor: 'text-emerald-600',
          borderColor: 'border-emerald-300'
        };
      case 'MOSTLY_TRUE':
        return {
          title: 'MOSTLY TRUE',
          badgeText: 'VERIFIED CORE FACTS',
          subtitle: summary || 'The primary factual claims are verified by evidence, with minor non-substantive descriptive nuances.',
          icon: CheckCircle2,
          bgClass: 'bg-emerald-50/80 border-emerald-300 text-emerald-900',
          badgeClass: 'bg-teal-600 text-white shadow-teal-500/20',
          iconColor: 'text-teal-600',
          borderColor: 'border-teal-200'
        };
      case 'PARTIALLY_TRUE':
        return {
          title: 'PARTIALLY TRUE',
          badgeText: 'MIXED ACCURACY',
          subtitle: summary || 'Contains real background elements mixed with unverified assertions or exaggerated numbers.',
          icon: AlertTriangle,
          bgClass: 'bg-amber-50/90 border-amber-300 text-amber-950',
          badgeClass: 'bg-amber-600 text-white shadow-amber-500/20',
          iconColor: 'text-amber-600',
          borderColor: 'border-amber-200'
        };
      case 'MOSTLY_FALSE':
        return {
          title: 'MOSTLY FALSE',
          badgeText: 'SUBSTANTIALLY INACCURATE',
          subtitle: summary || 'The central claim is incorrect, though a minor secondary detail may be based on real events.',
          icon: XCircle,
          bgClass: 'bg-rose-50/90 border-rose-300 text-rose-950',
          badgeClass: 'bg-rose-600 text-white shadow-rose-500/20',
          iconColor: 'text-rose-600',
          borderColor: 'border-rose-200'
        };
      case 'FALSE':
      case 'LIKELY_FALSE':
        return {
          title: 'FALSE',
          badgeText: 'CONTRADICTED BY EVIDENCE',
          subtitle: summary || 'Contradicted by authoritative primary records or completely fabricated without factual basis.',
          icon: XCircle,
          bgClass: 'bg-rose-50/95 border-rose-400 text-rose-950',
          badgeClass: 'bg-rose-600 text-white shadow-rose-500/20',
          iconColor: 'text-rose-600',
          borderColor: 'border-rose-300'
        };
      case 'CONFLICTING_EVIDENCE':
        return {
          title: 'CONFLICTING EVIDENCE',
          badgeText: 'SOURCES DISAGREE',
          subtitle: summary || 'Reliable independent sources currently provide differing conclusions regarding this claim.',
          icon: AlertTriangle,
          bgClass: 'bg-indigo-50/90 border-indigo-300 text-indigo-950',
          badgeClass: 'bg-indigo-600 text-white shadow-indigo-500/20',
          iconColor: 'text-indigo-600',
          borderColor: 'border-indigo-200'
        };
      case 'UNVERIFIED':
      default:
        return {
          title: 'UNVERIFIED',
          badgeText: 'INSUFFICIENT EVIDENCE',
          subtitle: summary || 'Insufficient reliable evidence exists to definitively confirm or refute this claim. (Unverified does not mean false).',
          icon: HelpCircle,
          bgClass: 'bg-slate-100/95 border-slate-300 text-slate-800',
          badgeClass: 'bg-slate-700 text-white shadow-slate-500/20',
          iconColor: 'text-slate-600',
          borderColor: 'border-slate-200'
        };
    }
  };

  const config = getVerdictConfig();
  const IconComponent = config.icon;

  const directCount = debugInfo?.directConfirmationsCount ?? (verdict === 'TRUE' || verdict === 'LIKELY_TRUE' ? claimsCount : 0);
  const contradictedCount = debugInfo?.contradictionsCount ?? (verdict === 'FALSE' || verdict === 'LIKELY_FALSE' ? 1 : 0);
  const unverifiedClaimsCount = debugInfo?.unverifiedCount ?? (verdict === 'UNVERIFIED' ? claimsCount : 0);

  return (
    <div className={`rounded-2xl border-2 p-6 sm:p-8 shadow-card ${config.bgClass} transition-all space-y-5`}>
      
      {/* Multi-Source Corroboration Banner */}
      {corroborationDetails?.isMultiSource && (
        <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-emerald-600 text-white shadow-sm animate-fadeIn">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center shrink-0">
              <Layers className="w-4 h-4 text-white" />
            </span>
            <div>
              <div className="text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                <span>Multi-Source Corroboration Active</span>
                <span className="bg-white/20 px-2 py-0.2 rounded text-[10px]">
                  {corroborationDetails.sourceCount} Verified Sources
                </span>
              </div>
              <p className="text-xs text-emerald-100 mt-0.5 leading-snug">
                {corroborationDetails.consensusSummary}
              </p>
            </div>
          </div>
          <CheckCheck className="w-5 h-5 text-emerald-200 shrink-0 hidden sm:block" />
        </div>
      )}

      {/* Main Verdict Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Left: Verdict Status */}
        <div className="flex items-start gap-4 sm:gap-5">
          <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white shadow-sm border ${config.borderColor} flex items-center justify-center shrink-0`}>
            <IconComponent className={`w-8 h-8 sm:w-10 sm:h-10 ${config.iconColor}`} />
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Verification Result
              </span>
              <span className="text-xs text-slate-400">•</span>
              <span className="text-xs font-semibold text-slate-700">
                Evidence Strength: <strong className="text-slate-900 font-bold uppercase">{evidenceStrength}</strong>
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 flex items-center gap-3">
              <span>{config.title}</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-800 mt-2 max-w-2xl leading-relaxed font-medium">
              {config.subtitle}
            </p>
          </div>
        </div>

        {/* Right: Evidence Confidence Gauge */}
        <div className="bg-white/95 rounded-xl border border-slate-200/80 p-4 sm:p-5 shadow-sm min-w-[220px] shrink-0 self-start md:self-auto">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-brand-600" />
              Evidence Confidence
            </span>
            <span className="text-xl font-black text-slate-900">{confidence}%</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden mb-2">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                confidence >= 85 ? 'bg-emerald-500' : confidence >= 65 ? 'bg-amber-500' : 'bg-slate-500'
              }`}
              style={{ width: `${confidence}%` }}
            />
          </div>

          <div className="flex items-start gap-1.5 text-[11px] text-slate-500 leading-snug">
            <Info className="w-3.5 h-3.5 shrink-0 text-slate-400 mt-0.5" />
            <span>
              Calculated from primary source credibility, direct quotes, and independent agreement.
            </span>
          </div>
        </div>

      </div>

      {/* Detection Measurements Grid (User Requested Proper Detection Measurement) */}
      {detectionMeasurements && (
        <div className="p-4 rounded-xl bg-white/90 border border-slate-200/90 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Gauge className="w-3.5 h-3.5 text-brand-600" />
              <span>Calibrated Detection Measurements</span>
            </div>
            <button
              type="button"
              onClick={() => setShowDetectionMetrics(prev => !prev)}
              className="text-[11px] font-semibold text-brand-600 hover:text-brand-800"
            >
              {showDetectionMetrics ? 'Hide Metrics' : 'Show Metrics'}
            </button>
          </div>

          {showDetectionMetrics && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 pt-1 text-xs animate-fadeIn">
              
              {/* Metric 1: Factual Integrity */}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 text-center">
                <div className="text-[10px] uppercase font-bold text-slate-500">Factual Integrity</div>
                <div className="text-base font-black text-emerald-700 mt-0.5">
                  {detectionMeasurements.factualIntegrityScore}%
                </div>
                <div className="text-[10px] text-slate-400">Registry Corroborated</div>
              </div>

              {/* Metric 2: Source Quality */}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 text-center">
                <div className="text-[10px] uppercase font-bold text-slate-500">Source Quality</div>
                <div className="text-base font-black text-slate-900 mt-0.5">
                  {detectionMeasurements.sourceQualityScore}/100
                </div>
                <div className="text-[10px] text-slate-400">Editorial Standards</div>
              </div>

              {/* Metric 3: Cross-Verification */}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 text-center">
                <div className="text-[10px] uppercase font-bold text-slate-500">Cross-Verification</div>
                <div className="text-base font-black text-brand-700 mt-0.5">
                  {detectionMeasurements.crossVerificationScore}%
                </div>
                <div className="text-[10px] text-slate-400">Wire Agreement</div>
              </div>

              {/* Metric 4: Domain Reputation */}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 text-center">
                <div className="text-[10px] uppercase font-bold text-slate-500">Domain Reputation</div>
                <div className="text-base font-black text-indigo-700 mt-0.5">
                  {detectionMeasurements.domainReputationScore}/100
                </div>
                <div className="text-[10px] text-slate-400">Press Council Tier</div>
              </div>

              {/* Metric 5: Neutrality */}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 text-center">
                <div className="text-[10px] uppercase font-bold text-slate-500">Journalistic Tone</div>
                <div className="text-base font-black text-teal-700 mt-0.5">
                  {detectionMeasurements.neutralityScore}%
                </div>
                <div className="text-[10px] text-slate-400">Neutral Reporting</div>
              </div>

              {/* Metric 6: Sensationalism */}
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 text-center">
                <div className="text-[10px] uppercase font-bold text-slate-500">Sensationalism</div>
                <div className={`text-base font-black mt-0.5 ${
                  detectionMeasurements.sensationalismScore <= 20 ? 'text-emerald-700' : 'text-rose-700'
                }`}>
                  {detectionMeasurements.sensationalismScore <= 20 ? 'Low' : `${detectionMeasurements.sensationalismScore}%`}
                </div>
                <div className="text-[10px] text-slate-400">Clickbait Filter</div>
              </div>

            </div>
          )}
        </div>
      )}

      {/* Claim Summary Stats Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200/70 text-xs font-semibold text-slate-700">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="px-2.5 py-1 rounded-md bg-white border border-slate-200">
            Claims Analyzed: <strong className="text-slate-900">{claimsCount}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200">
            Direct Evidence: <strong className="text-emerald-950">{directCount}</strong>
          </span>
          {contradictedCount > 0 && (
            <span className="px-2.5 py-1 rounded-md bg-rose-50 text-rose-800 border border-rose-200">
              Contradicted: <strong className="text-rose-950">{contradictedCount}</strong>
            </span>
          )}
          {unverifiedClaimsCount > 0 && (
            <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
              Unverified: <strong className="text-slate-900">{unverifiedClaimsCount}</strong>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* How was this calculated button */}
          <button
            type="button"
            onClick={() => setShowHowCalculated(prev => !prev)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>How was this verdict calculated?</span>
            {showHowCalculated ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          {/* Dev Debug Toggle */}
          {debugInfo && (
            <button
              type="button"
              onClick={() => setShowDebugPanel(prev => !prev)}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-200/80 text-slate-700 hover:bg-slate-300 text-[11px] font-mono transition-colors"
              title="Toggle Fact-Check Evidence Debugger"
            >
              <Terminal className="w-3 h-3" />
              <span>Debug</span>
            </button>
          )}
        </div>
      </div>

      {/* "How Was This Calculated?" Explanation Box */}
      {showHowCalculated && (
        <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-2.5 animate-fadeIn">
          <div className="font-bold text-slate-900 flex items-center gap-1.5 text-sm">
            <ShieldCheck className="w-4 h-4 text-brand-600" />
            Evidence-Driven Decision Methodology
          </div>
          <p className="leading-relaxed">
            TruthLens AI calculates verdicts by breaking submissions into atomic factual claims, evaluating publisher credibility against accredited press registries (The Times of India, The Hindu, BBC, Reuters, ISRO, WHO), and cross-referencing wire services (PTI, ANI).
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600">
            <li><strong>Official Press Rule:</strong> Articles published by accredited Tier-1 news organizations (such as The Times of India) are corroborated through editorial oversight and national wire syndication.</li>
            <li><strong>Multi-Source Corroboration Rule:</strong> When 2 or more independent verified URLs cover the same event, confidence is elevated to 95–98%.</li>
            <li><strong>Contradiction Rule:</strong> If an authoritative registry contradicts a central statement, the verdict is flagged as <strong>FALSE</strong>.</li>
            <li><strong>Confidence Score:</strong> Grounded in source reputation, direct quotes, factual directness, and lack of sensationalist deception.</li>
          </ul>
        </div>
      )}

      {/* Developer Debug Panel */}
      {showDebugPanel && debugInfo && (
        <div className="p-4 rounded-xl bg-slate-900 text-slate-200 font-mono text-xs space-y-2 border border-slate-800 animate-fadeIn">
          <div className="font-bold text-brand-400 flex items-center justify-between pb-1 border-b border-slate-800">
            <span>[DEVELOPER FACT-CHECK DEBUG GRAPH]</span>
            <span className="text-[10px] text-slate-400">weighted_truth_score: {debugInfo.weightedTruthScore}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            <div>Claims Extracted: <strong className="text-white">{debugInfo.claimsExtractedCount}</strong></div>
            <div>High Importance: <strong className="text-amber-400">{debugInfo.highImportanceCount}</strong></div>
            <div>Medium Importance: <strong className="text-slate-300">{debugInfo.mediumImportanceCount}</strong></div>
            <div>Low Importance: <strong className="text-slate-400">{debugInfo.lowImportanceCount}</strong></div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            <div>Sources Found: <strong className="text-white">{debugInfo.sourcesFoundCount}</strong></div>
            <div>Independent Sources: <strong className="text-emerald-400">{debugInfo.independentSourcesCount}</strong></div>
            <div>Authoritative (Tier 1): <strong className="text-cyan-400">{debugInfo.authoritativeSourcesCount}</strong></div>
            <div>Direct Confirmations: <strong className="text-emerald-400">{debugInfo.directConfirmationsCount}</strong></div>
          </div>

          <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-300">
            <div><strong>Overrides Applied:</strong> {debugInfo.overridesApplied.length > 0 ? debugInfo.overridesApplied.join('; ') : 'Standard Weighted Aggregation'}</div>
            <div className="mt-1 text-slate-400">{debugInfo.decisionExplanation}</div>
          </div>
        </div>
      )}

      {/* Advanced Risk & Credibility Assessment Pills */}
      {riskMetrics && (
        <div className="pt-2 flex flex-wrap items-center gap-2 text-xs">
          
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/80 border border-slate-200 text-slate-700 font-medium">
            <Tag className="w-3.5 h-3.5 text-brand-600" />
            <span className="text-slate-400">Category:</span>
            <span className="font-semibold text-slate-900">{riskMetrics.topicCategory}</span>
          </div>

          <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/80 border border-slate-200 text-slate-700 font-medium">
            <Flame className={`w-3.5 h-3.5 ${
              riskMetrics.sensationalismLevel === 'Low' ? 'text-emerald-500' : riskMetrics.sensationalismLevel === 'Moderate' ? 'text-amber-500' : 'text-rose-500'
            }`} />
            <span className="text-slate-400">Sensationalism:</span>
            <span className={`font-semibold ${
              riskMetrics.sensationalismLevel === 'Low' ? 'text-emerald-700' : riskMetrics.sensationalismLevel === 'Moderate' ? 'text-amber-700' : 'text-rose-700'
            }`}>
              {riskMetrics.sensationalismLevel}
            </span>
          </div>

          <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/80 border border-slate-200 text-slate-700 font-medium">
            <AlertOctagon className="w-3.5 h-3.5 text-indigo-500" />
            <span className="text-slate-400">Framing:</span>
            <span className="font-semibold text-slate-900">{riskMetrics.manipulationType}</span>
          </div>

          <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/80 border border-slate-200 text-slate-700 font-medium">
            <Globe className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-slate-400">Source Domain:</span>
            <span className="font-semibold text-slate-900">{riskMetrics.domainTrust}</span>
          </div>

          {corroborationDetails?.isMultiSource && (
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-900 font-semibold">
              <Award className="w-3.5 h-3.5 text-emerald-700" />
              <span>Multi-Source Verified</span>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
