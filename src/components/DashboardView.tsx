import React from 'react';
import { FactCheckResult } from '../types';
import { calculateDashboardStats } from '../services/storage';
import { BarChart3, ShieldCheck, AlertTriangle, XCircle, HelpCircle, TrendingUp, Sparkles, Layers, BookOpen, ArrowRight } from 'lucide-react';

interface DashboardViewProps {
  factChecks: FactCheckResult[];
  onSelectFactCheck: (item: FactCheckResult) => void;
  onStartNewCheck: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  factChecks,
  onSelectFactCheck,
  onStartNewCheck
}) => {
  const stats = calculateDashboardStats(factChecks);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 border border-brand-200 flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </span>
            Verification Intelligence Dashboard
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Aggregate metrics on misinformation trends, verdict distributions, and verified evidence health.
          </p>
        </div>

        <button
          onClick={onStartNewCheck}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs shadow-sm transition-all self-start sm:self-auto"
        >
          <span>Check a News Story</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Top 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Checks */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-card">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center justify-between">
            <span>Total Fact Checks</span>
            <Layers className="w-4 h-4 text-brand-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 mb-1">
            {stats.totalChecks}
          </div>
          <p className="text-[11px] text-slate-500">
            {stats.claimsAnalyzedCount} atomic claims verified
          </p>
        </div>

        {/* Likely True */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-card">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1 flex items-center justify-between">
            <span>Likely True</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-700 mb-1">
            {stats.likelyTrueCount}
          </div>
          <p className="text-[11px] text-slate-500">
            {stats.totalChecks > 0 ? Math.round((stats.likelyTrueCount / stats.totalChecks) * 100) : 0}% of analyzed cases
          </p>
        </div>

        {/* Partially True */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-card">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-1 flex items-center justify-between">
            <span>Partially True</span>
            <AlertTriangle className="w-4 h-4 text-amber-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-700 mb-1">
            {stats.partiallyTrueCount}
          </div>
          <p className="text-[11px] text-slate-500">
            Contains exaggerated elements
          </p>
        </div>

        {/* Likely False */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-card">
          <div className="text-xs font-bold uppercase tracking-wider text-rose-600 mb-1 flex items-center justify-between">
            <span>Likely False</span>
            <XCircle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-rose-700 mb-1">
            {stats.likelyFalseCount}
          </div>
          <p className="text-[11px] text-slate-500">
            Debunked by verified records
          </p>
        </div>

      </div>

      {/* Visual Verdict Distribution & Top Misinformation Tropes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Verdict Distribution Bar Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6">
          <div className="flex items-center justify-between gap-2 mb-6">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-brand-600" />
              Verdict Distribution
            </h3>
            <span className="text-xs text-slate-400 font-medium">
              Avg Confidence: <strong className="text-slate-800">{stats.avgConfidence}%</strong>
            </span>
          </div>

          <div className="space-y-4">
            
            {/* True */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  Likely True
                </span>
                <span className="font-bold">{stats.likelyTrueCount} checks</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-emerald-500 h-full rounded-full transition-all duration-700"
                  style={{ width: `${stats.totalChecks > 0 ? (stats.likelyTrueCount / stats.totalChecks) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Partially True */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  Partially True / Mixed
                </span>
                <span className="font-bold">{stats.partiallyTrueCount} checks</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-amber-500 h-full rounded-full transition-all duration-700"
                  style={{ width: `${stats.totalChecks > 0 ? (stats.partiallyTrueCount / stats.totalChecks) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Likely False */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  Likely False / Debunked
                </span>
                <span className="font-bold">{stats.likelyFalseCount} checks</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-rose-500 h-full rounded-full transition-all duration-700"
                  style={{ width: `${stats.totalChecks > 0 ? (stats.likelyFalseCount / stats.totalChecks) * 100 : 0}%` }}
                />
              </div>
            </div>

            {/* Unverified */}
            <div>
              <div className="flex items-center justify-between text-xs font-medium text-slate-700 mb-1.5">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
                  Unverified / Insufficient Proof
                </span>
                <span className="font-bold">{stats.unverifiedCount} checks</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-slate-400 h-full rounded-full transition-all duration-700"
                  style={{ width: `${stats.totalChecks > 0 ? (stats.unverifiedCount / stats.totalChecks) * 100 : 0}%` }}
                />
              </div>
            </div>

          </div>
        </div>

        {/* Top Detected Misinformation Patterns */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6">
          <div className="flex items-center justify-between gap-2 mb-6">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-600" />
              Frequent Misinformation Patterns
            </h3>
            <span className="text-xs text-slate-400 font-medium">Flagged Patterns</span>
          </div>

          <div className="space-y-3">
            {stats.topMisleadingPatterns.length > 0 ? (
              stats.topMisleadingPatterns.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center font-bold text-xs">
                      #{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-800">
                      {item.pattern}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                    {item.count} instances
                  </span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 py-6 text-center">
                Analyze more stories to populate misinformation pattern trends.
              </p>
            )}
          </div>
        </div>

      </div>

      {/* Recent Fact Checks Feed */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 sm:p-7">
        <div className="flex items-center justify-between gap-2 mb-6 pb-4 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-900 text-base sm:text-lg">
              Recent Fact-Check Reports
            </h3>
            <p className="text-xs text-slate-500">
              Live chronological feed of analyzed claims
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
            {factChecks.slice(0, 5).length} shown
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {factChecks.slice(0, 5).map(item => (
            <div
              key={item.id}
              onClick={() => onSelectFactCheck(item)}
              className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 -mx-3 px-3 rounded-xl transition-colors cursor-pointer group"
            >
              <div>
                <h4 className="font-bold text-slate-900 text-sm group-hover:text-brand-600 transition-colors line-clamp-1">
                  {item.originalHeadline}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                  {item.summary}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto">
                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                  item.verdict === 'LIKELY_TRUE'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : item.verdict === 'PARTIALLY_TRUE'
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : item.verdict === 'LIKELY_FALSE'
                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}>
                  {item.verdict.replace('_', ' ')}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-600 transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
