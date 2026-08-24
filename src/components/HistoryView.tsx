import React, { useState } from 'react';
import { FactCheckResult, VerdictType } from '../types';
import { History, Search, Filter, Trash2, ArrowRight, ShieldCheck, AlertTriangle, XCircle, HelpCircle, Calendar, BookOpen, Layers, RotateCcw } from 'lucide-react';

interface HistoryViewProps {
  factChecks: FactCheckResult[];
  onSelectFactCheck: (item: FactCheckResult) => void;
  onDeleteFactCheck: (id: string) => void;
  onClearHistory: () => void;
  onResetDemoData: () => void;
  onStartNewCheck: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  factChecks,
  onSelectFactCheck,
  onDeleteFactCheck,
  onClearHistory,
  onResetDemoData,
  onStartNewCheck
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterVerdict, setFilterVerdict] = useState<string>('ALL');

  const filteredChecks = factChecks.filter(item => {
    const matchesSearch =
      item.originalHeadline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.originalText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter =
      filterVerdict === 'ALL' || item.verdict === filterVerdict;

    return matchesSearch && matchesFilter;
  });

  const getVerdictBadge = (verdict: VerdictType) => {
    switch (verdict) {
      case 'LIKELY_TRUE':
        return {
          label: 'Likely True',
          icon: ShieldCheck,
          className: 'bg-emerald-50 text-emerald-700 border-emerald-200'
        };
      case 'PARTIALLY_TRUE':
        return {
          label: 'Partially True',
          icon: AlertTriangle,
          className: 'bg-amber-50 text-amber-700 border-amber-200'
        };
      case 'LIKELY_FALSE':
        return {
          label: 'Likely False',
          icon: XCircle,
          className: 'bg-rose-50 text-rose-700 border-rose-200'
        };
      case 'UNVERIFIED':
      default:
        return {
          label: 'Unverified',
          icon: HelpCircle,
          className: 'bg-slate-100 text-slate-700 border-slate-200'
        };
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-brand-50 text-brand-600 border border-brand-200 flex items-center justify-center">
              <History className="w-5 h-5" />
            </span>
            Fact Check History
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Browse and review all previously verified news articles, claims, and studies.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onStartNewCheck}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs shadow-sm transition-all"
          >
            <span>New Fact Check</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onResetDemoData}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium transition-colors"
            title="Reset to initial comprehensive demo cases"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demos</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        
        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search previous fact checks..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 transition-all"
          />
        </div>

        {/* Verdict Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 no-scrollbar">
          {[
            { key: 'ALL', label: 'All' },
            { key: 'LIKELY_TRUE', label: 'True' },
            { key: 'PARTIALLY_TRUE', label: 'Partially True' },
            { key: 'LIKELY_FALSE', label: 'False' },
            { key: 'UNVERIFIED', label: 'Unverified' }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilterVerdict(tab.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                filterVerdict === tab.key
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

      </div>

      {/* Fact Checks Grid */}
      {filteredChecks.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto shadow-sm">
          <HelpCircle className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-slate-800 text-base mb-1">No matching fact-checks found</h3>
          <p className="text-xs text-slate-500 mb-6">
            Try adjusting your search terms or filter, or analyze a new news claim.
          </p>
          <button
            onClick={onStartNewCheck}
            className="px-4 py-2 rounded-xl bg-brand-600 text-white font-semibold text-xs shadow-sm hover:bg-brand-700 transition-colors"
          >
            Start a Fact Check
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredChecks.map(item => {
            const badge = getVerdictBadge(item.verdict);
            const BadgeIcon = badge.icon;
            const formattedDate = new Date(item.dateChecked).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            });

            return (
              <div
                key={item.id}
                onClick={() => onSelectFactCheck(item)}
                className="bg-white rounded-2xl border border-slate-200 hover:border-brand-300 hover:shadow-card p-5 sm:p-6 transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${badge.className}`}>
                      <BadgeIcon className="w-3.5 h-3.5" />
                      <span>{badge.label}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {item.demoBadge && (
                        <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                          Demo
                        </span>
                      )}
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formattedDate}
                      </span>
                    </div>
                  </div>

                  {/* Headline */}
                  <h3 className="font-bold text-slate-900 text-base mb-2 group-hover:text-brand-600 transition-colors line-clamp-2">
                    {item.originalHeadline || item.originalText.slice(0, 80)}
                  </h3>

                  {/* Summary excerpt */}
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-4">
                    {item.summary}
                  </p>
                </div>

                {/* Bottom Stats & Delete button */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 font-medium">
                      <Layers className="w-3.5 h-3.5 text-slate-400" />
                      {item.claims.length} Claims
                    </span>
                    <span className="flex items-center gap-1 font-medium">
                      <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                      {item.sourcesCheckedCount || item.sources.length} Sources
                    </span>
                    <span className="font-bold text-slate-800">
                      {item.confidence}% Conf.
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteFactCheck(item.id);
                      }}
                      className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
                      title="Delete this record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 group-hover:translate-x-0.5 transition-transform">
                      <span>View</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
