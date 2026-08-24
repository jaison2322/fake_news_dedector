import React, { useState, useEffect } from 'react';
import { FactCheckResult, NewsSummary } from '../../types';
import { generateNewsSummary } from '../../services/analyzer';
import {
  Sparkles,
  FileText,
  Volume2,
  VolumeX,
  Copy,
  Check,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  HelpCircle,
  ShieldCheck,
  Compass,
  Layers,
  ArrowRight,
  Info,
  BookOpen,
  Share2,
  CheckCheck,
  Lightbulb,
  Radio,
  FileSearch,
  History,
  AlignLeft
} from 'lucide-react';

interface NewsSummaryCardProps {
  factCheck: FactCheckResult;
}

export const NewsSummaryCard: React.FC<NewsSummaryCardProps> = ({ factCheck }) => {
  // Ensure we always have a newsSummary object (using generated fallback if absent)
  const summary: NewsSummary = factCheck.newsSummary || generateNewsSummary({
    originalHeadline: factCheck.originalHeadline,
    originalText: factCheck.originalText,
    verdict: factCheck.verdict,
    summary: factCheck.summary,
    whatIsActuallyKnown: factCheck.whatIsActuallyKnown,
    mainProblem: factCheck.mainProblem,
    correctedNews: factCheck.correctedNews,
    claims: factCheck.claims,
    sources: factCheck.sources,
    sourcesCheckedCount: factCheck.sourcesCheckedCount,
    confidence: factCheck.confidence
  });

  const [activeTab, setActiveTab] = useState<'brief' | 'narrative' | 'detailed' | 'takeaways' | 'comparison'>('brief');
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSpeechSupported(true);
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleCopySummary = async () => {
    const textToCopy = `📰 NEWS SUMMARY ACCORDING TO VERIFICATION RESULTS\n\n` +
      `📌 Headline: ${summary.headline}\n` +
      `⚖️ Verification Status: ${summary.factualTruthStatus} (${factCheck.confidence}% Confidence)\n\n` +
      `💡 Brief Explanation:\n${summary.briefExplanation || summary.overview}\n\n` +
      `📝 Narrative Overview:\n${summary.overview}\n\n` +
      `🔍 Key Takeaways:\n${summary.keyTakeaways.map(t => `• ${t}`).join('\n')}\n\n` +
      `🛡️ Verified Ground Reality:\n${summary.coreContext}\n\n` +
      (summary.detailedNewsStory ? `📖 Detailed News Breakdown:\n${summary.detailedNewsStory}\n\n` : '') +
      `🧭 Reader Recommendation: ${summary.readerRecommendation || 'Verify claims through primary sources.'}\n\n` +
      `— Verified by TruthLens AI`;

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleToggleSpeech = () => {
    if (!speechSupported) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      window.speechSynthesis.cancel();
      const readText = `${summary.headline}. ${summary.briefExplanation || ''}. ${summary.overview}. Key takeaways: ${summary.keyTakeaways.join('. ')}. ${summary.readerRecommendation || ''}`;
      const utterance = new SpeechSynthesisUtterance(readText);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
    }
  };

  // Verdict tone visual styles
  const getThemeStyles = () => {
    switch (summary.verdictTone) {
      case 'positive':
        return {
          border: 'border-emerald-200/90 shadow-emerald-500/5',
          accentBg: 'bg-emerald-50/70',
          accentBorder: 'border-emerald-200',
          badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          titleColor: 'text-emerald-950',
          iconColor: 'text-emerald-600',
          indicatorColor: 'bg-emerald-500',
          cardBg: 'bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/30',
          briefBorder: 'border-emerald-300 bg-emerald-50/60 text-emerald-950'
        };
      case 'negative':
        return {
          border: 'border-rose-200/90 shadow-rose-500/5',
          accentBg: 'bg-rose-50/70',
          accentBorder: 'border-rose-200',
          badgeBg: 'bg-rose-100 text-rose-800 border-rose-300',
          titleColor: 'text-rose-950',
          iconColor: 'text-rose-600',
          indicatorColor: 'bg-rose-500',
          cardBg: 'bg-gradient-to-br from-white via-rose-50/20 to-orange-50/20',
          briefBorder: 'border-rose-300 bg-rose-50/60 text-rose-950'
        };
      case 'warning':
        return {
          border: 'border-amber-200/90 shadow-amber-500/5',
          accentBg: 'bg-amber-50/70',
          accentBorder: 'border-amber-200',
          badgeBg: 'bg-amber-100 text-amber-800 border-amber-300',
          titleColor: 'text-amber-950',
          iconColor: 'text-amber-600',
          indicatorColor: 'bg-amber-500',
          cardBg: 'bg-gradient-to-br from-white via-amber-50/20 to-yellow-50/20',
          briefBorder: 'border-amber-300 bg-amber-50/60 text-amber-950'
        };
      default:
        return {
          border: 'border-indigo-200/90 shadow-indigo-500/5',
          accentBg: 'bg-indigo-50/70',
          accentBorder: 'border-indigo-200',
          badgeBg: 'bg-indigo-100 text-indigo-800 border-indigo-300',
          titleColor: 'text-indigo-950',
          iconColor: 'text-indigo-600',
          indicatorColor: 'bg-indigo-500',
          cardBg: 'bg-gradient-to-br from-white via-indigo-50/20 to-slate-50/30',
          briefBorder: 'border-indigo-300 bg-indigo-50/60 text-indigo-950'
        };
    }
  };

  const theme = getThemeStyles();

  return (
    <div className={`rounded-2xl border ${theme.border} ${theme.cardBg} shadow-card p-6 sm:p-7 relative overflow-hidden transition-all space-y-5`}>
      
      {/* Top Accent Strip */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 ${theme.indicatorColor}`} />

      {/* Header with Title & Interactive Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-slate-200/80">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white shadow-sm border border-slate-200/90 flex items-center justify-center text-brand-600 shrink-0">
            <Sparkles className="w-5 h-5 text-brand-600" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                News Summary According to Verification Results
              </h3>
              <span className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${theme.badgeBg} shadow-xs flex items-center gap-1`}>
                <span className={`w-1.5 h-1.5 rounded-full ${theme.indicatorColor} animate-pulse`} />
                {summary.factualTruthStatus}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Evidence-based brief explanation, detailed news synthesis & primary source verification
            </p>
          </div>
        </div>

        {/* Action Buttons: Audio Listen & Copy */}
        <div className="flex items-center gap-2">
          {speechSupported && (
            <button
              onClick={handleToggleSpeech}
              title={isSpeaking ? 'Stop Audio Read-Aloud' : 'Listen to News Summary (Text-to-Speech)'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all active:scale-95 shadow-xs ${
                isSpeaking
                  ? 'bg-brand-600 text-white border-brand-700 animate-pulse'
                  : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
              }`}
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span>Stop Audio</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-brand-600" />
                  <span>Listen</span>
                </>
              )}
            </button>
          )}

          <button
            onClick={handleCopySummary}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-all active:scale-95 shadow-xs"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Copied Summary!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-500" />
                <span>Copy Summary</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Verified Headline Banner */}
      <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/90 shadow-sm space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
          <span className="uppercase tracking-wider font-bold text-slate-500 flex items-center gap-1">
            <Radio className="w-3.5 h-3.5 text-brand-600" />
            Verified Synthesis Headline
          </span>
          <span>Fact-Checked Confidence: <strong className="text-slate-900 font-bold">{factCheck.confidence}%</strong></span>
        </div>
        <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
          {summary.headline}
        </h4>
      </div>

      {/* 🌟 Brief Explanation Callout: High-Impact 1-Minute Story & Verification Summary */}
      <div className={`rounded-xl p-4 sm:p-5 border-2 shadow-xs flex items-start gap-3.5 transition-all ${theme.briefBorder}`}>
        <div className="w-8 h-8 rounded-lg bg-white shadow-xs border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
          <Lightbulb className={`w-4 h-4 ${theme.iconColor}`} />
        </div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-800">
              Brief News Story & Verification Explanation
            </span>
            <span className="text-[10px] font-bold px-2 py-0.2 rounded-md bg-white/80 border border-slate-300 text-slate-700">
              Quick Brief
            </span>
          </div>
          <p className="text-sm sm:text-base font-medium leading-relaxed">
            {summary.briefExplanation || summary.overview}
          </p>
        </div>
      </div>

      {/* View Mode Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200/70 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('brief')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 shrink-0 ${
            activeTab === 'brief'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5" />
          <span>Brief & Core Insights</span>
        </button>

        <button
          onClick={() => setActiveTab('narrative')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 shrink-0 ${
            activeTab === 'narrative'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Synthesized Narrative</span>
        </button>

        <button
          onClick={() => setActiveTab('detailed')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 shrink-0 ${
            activeTab === 'detailed'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <AlignLeft className="w-3.5 h-3.5" />
          <span>Detailed News & Backstory</span>
        </button>

        <button
          onClick={() => setActiveTab('takeaways')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 shrink-0 ${
            activeTab === 'takeaways'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <CheckCheck className="w-3.5 h-3.5" />
          <span>Key Takeaways ({summary.keyTakeaways.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('comparison')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 shrink-0 ${
            activeTab === 'comparison'
              ? 'bg-slate-900 text-white shadow-sm'
              : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Reported vs. Verified Reality</span>
        </button>
      </div>

      {/* Tab 1: Brief Explanation & Core Insights */}
      {activeTab === 'brief' && (
        <div className="space-y-4 animate-fadeIn">
          
          {/* 2-Column Core Ground Reality vs Main Problem */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* What is Actually Known (Ground Reality) */}
            <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Ground Reality (What is Proven)</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {summary.coreContext}
                </p>
              </div>

              <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span>Verified Authority</span>
                <span className="font-semibold text-slate-700">{factCheck.sources[0]?.name || 'Official Primary Registries'}</span>
              </div>
            </div>

            {/* Main Vulnerability / Distortion Point */}
            <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-700 mb-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>Key Inaccuracy or Distortion Point</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {factCheck.mainProblem}
                </p>
              </div>

              <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                <span>Evidence Strength</span>
                <span className="font-semibold text-slate-700">{factCheck.evidenceStrength}</span>
              </div>
            </div>

          </div>

          {/* Quick Key Takeaways Preview */}
          <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-xs space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
              <CheckCheck className="w-4 h-4 text-brand-600" />
              <span>Core Verification Highlights:</span>
            </div>
            <div className="space-y-1.5">
              {summary.keyTakeaways.slice(0, 3).map((takeaway, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                  <span className="text-brand-600 font-bold">•</span>
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Tab 2: Synthesized Narrative Overview */}
      {activeTab === 'narrative' && (
        <div className="space-y-4 animate-fadeIn">
          
          {/* Main Story Narrative */}
          <div className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <FileText className="w-4 h-4 text-brand-600" />
              <span>Full Narrative Summary (According to Verified Evidence)</span>
            </div>
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
              {summary.overview}
            </p>
          </div>

          {/* Contextual Paragraph */}
          <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed space-y-2">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-brand-600" />
              <span>Broader Factual Background & Context</span>
            </div>
            <p>{summary.coreContext}</p>
          </div>

        </div>
      )}

      {/* Tab 3: Detailed News Story & Backstory */}
      {activeTab === 'detailed' && (
        <div className="space-y-4 animate-fadeIn">
          
          <div className="bg-white rounded-xl p-5 sm:p-6 border border-slate-200/90 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700">
                <AlignLeft className="w-4 h-4 text-brand-600" />
                <span>In-Depth News Story & Investigation Details</span>
              </div>
              <span className="text-xs text-slate-400 font-medium">
                {factCheck.sourcesCheckedCount} Primary Sources Checked
              </span>
            </div>

            {/* Detailed News Story Narrative */}
            <div className="space-y-3 text-sm text-slate-800 leading-relaxed whitespace-pre-line">
              {summary.detailedNewsStory || `${summary.overview}\n\nGround Reality:\n${summary.coreContext}`}
            </div>

            {/* Corrected / Proven Facts Callout */}
            <div className="mt-4 p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs sm:text-sm text-emerald-950 space-y-1">
              <div className="font-bold text-emerald-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Verified Accurate Reporting:</span>
              </div>
              <p className="leading-relaxed">{factCheck.correctedNews}</p>
            </div>
          </div>

        </div>
      )}

      {/* Tab 4: Factual Key Takeaways */}
      {activeTab === 'takeaways' && (
        <div className="space-y-3 animate-fadeIn">
          <div className="bg-white rounded-xl p-5 border border-slate-200/90 shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
              <CheckCheck className="w-4 h-4 text-brand-600" />
              <span>Key Verification Takeaways & Core Takeaways</span>
            </div>

            <div className="space-y-2.5">
              {summary.keyTakeaways.map((takeaway, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200/70 text-xs sm:text-sm text-slate-800 leading-relaxed"
                >
                  <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{takeaway}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Reported vs Verified Reality Comparison */}
      {activeTab === 'comparison' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* What Was Reported */}
            <div className="bg-white rounded-xl p-5 border border-rose-200/80 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 pb-2 border-b border-rose-100">
                <XCircle className="w-4 h-4 text-rose-600" />
                <span>What Was Reported in the Original Story</span>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p className="font-semibold text-slate-900">
                  Headline: "{factCheck.originalHeadline}"
                </p>
                <div className="bg-rose-50/50 p-3 rounded-lg border border-rose-200/50 text-xs text-rose-900 leading-relaxed">
                  {factCheck.originalText}
                </div>
              </div>
            </div>

            {/* What Is Actually Verified */}
            <div className="bg-white rounded-xl p-5 border border-emerald-200/80 shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 pb-2 border-b border-emerald-100">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>What The Verified Investigation Proves</span>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <p className="font-semibold text-slate-900">
                  Verified Status: {summary.factualTruthStatus}
                </p>
                <div className="bg-emerald-50/50 p-3 rounded-lg border border-emerald-200/50 text-xs text-emerald-900 leading-relaxed">
                  {factCheck.correctedNews}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Reader Guidance & Recommendation Box */}
      {summary.readerRecommendation && (
        <div className={`p-4 rounded-xl border flex items-start gap-3 text-xs sm:text-sm ${
          summary.verdictTone === 'positive'
            ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
            : summary.verdictTone === 'negative'
            ? 'bg-rose-50/80 border-rose-200 text-rose-900'
            : summary.verdictTone === 'warning'
            ? 'bg-amber-50/80 border-amber-200 text-amber-900'
            : 'bg-indigo-50/80 border-indigo-200 text-indigo-900'
        }`}>
          <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold">Reader Recommendation: </strong>
            <span>{summary.readerRecommendation}</span>
          </div>
        </div>
      )}

      {/* Footer Meta & Source Attribution */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/60 text-[11px] text-slate-400">
        <span className="flex items-center gap-1">
          <Compass className="w-3.5 h-3.5 text-slate-400" />
          {summary.sourceAttribution || `Cross-referenced across ${factCheck.sourcesCheckedCount} verified source(s).`}
        </span>
        <span className="font-medium text-slate-500">
          Generated in real-time by TruthLens AI Verification Engine
        </span>
      </div>

    </div>
  );
};
