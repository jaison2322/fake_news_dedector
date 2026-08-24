import React, { useState } from 'react';
import { ClaimItem, EvidenceSource } from '../../types';
import { Layers, CheckCircle2, AlertTriangle, XCircle, HelpCircle, ShieldAlert, BookOpen, Table, LayoutGrid } from 'lucide-react';

interface ClaimBreakdownProps {
  claims: ClaimItem[];
  sources: EvidenceSource[];
}

export const ClaimBreakdown: React.FC<ClaimBreakdownProps> = ({ claims, sources }) => {
  const [filter, setFilter] = useState<'ALL' | 'SUPPORTED' | 'CONTRADICTED'>('ALL');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  const getVerdictBadge = (verdict: ClaimItem['verdict']) => {
    switch (verdict) {
      case 'TRUE':
      case 'SUPPORTED':
        return {
          label: 'TRUE / Directly Confirmed',
          icon: CheckCircle2,
          className: 'bg-emerald-50 text-emerald-800 border-emerald-300 font-bold'
        };
      case 'MOSTLY_TRUE':
      case 'PARTIALLY_SUPPORTED':
        return {
          label: 'MOSTLY TRUE',
          icon: CheckCircle2,
          className: 'bg-teal-50 text-teal-800 border-teal-300 font-bold'
        };
      case 'PARTIALLY_TRUE':
        return {
          label: 'PARTIALLY TRUE',
          icon: AlertTriangle,
          className: 'bg-amber-50 text-amber-800 border-amber-300 font-bold'
        };
      case 'UNSUPPORTED':
      case 'MOSTLY_FALSE':
        return {
          label: 'UNSUPPORTED',
          icon: XCircle,
          className: 'bg-rose-50 text-rose-800 border-rose-300 font-bold'
        };
      case 'FALSE':
      case 'CONTRADICTED':
        return {
          label: 'FALSE / Contradicted',
          icon: ShieldAlert,
          className: 'bg-rose-100 text-rose-900 border-rose-400 font-black'
        };
      case 'UNVERIFIED':
      default:
        return {
          label: 'UNVERIFIED',
          icon: HelpCircle,
          className: 'bg-slate-100 text-slate-700 border-slate-300 font-semibold'
        };
    }
  };

  const filteredClaims = claims.filter(item => {
    if (filter === 'SUPPORTED') return item.verdict === 'TRUE' || item.verdict === 'SUPPORTED' || item.verdict === 'MOSTLY_TRUE';
    if (filter === 'CONTRADICTED') return item.verdict === 'FALSE' || item.verdict === 'CONTRADICTED' || item.verdict === 'MOSTLY_FALSE';
    return true;
  });

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-7 space-y-5">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Layers className="w-4 h-4" />
          </span>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Claim-by-Claim Evidence Breakdown
            </h3>
            <p className="text-xs text-slate-500">
              Granular evaluation of each factual statement against primary registries
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {/* View Toggle */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
            <button
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-md ${viewMode === 'cards' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-500'}`}
              title="Card View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-md ${viewMode === 'table' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-500'}`}
              title="Evidence Table View"
            >
              <Table className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1 text-xs">
            <button
              onClick={() => setFilter('ALL')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                filter === 'ALL' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All ({claims.length})
            </button>
            <button
              onClick={() => setFilter('SUPPORTED')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                filter === 'SUPPORTED' ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
              }`}
            >
              True / Supported
            </button>
            <button
              onClick={() => setFilter('CONTRADICTED')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                filter === 'CONTRADICTED' ? 'bg-rose-600 text-white' : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
              }`}
            >
              False / Contradicted
            </button>
          </div>
        </div>
      </div>

      {/* View 1: Evidence Table Mode (Section 31 of prompt) */}
      {viewMode === 'table' ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase font-bold tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="p-3">Claim Proposition</th>
                <th className="p-3">Importance</th>
                <th className="p-3">Verdict</th>
                <th className="p-3">Evidence Type</th>
                <th className="p-3">Primary Source Quality</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredClaims.map((item, idx) => {
                const badge = getVerdictBadge(item.verdict);
                const matchedSource = sources.find(s => item.sourceIds?.includes(s.id)) || sources[0];

                return (
                  <tr key={item.id || idx} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3 font-semibold text-slate-900 max-w-xs">
                      "{item.claim}"
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        item.importance === 'HIGH' ? 'bg-amber-100 text-amber-800' : item.importance === 'MEDIUM' ? 'bg-slate-100 text-slate-700' : 'bg-slate-50 text-slate-500'
                      }`}>
                        {item.importance || 'HIGH'}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full border text-[11px] font-bold ${badge.className}`}>
                        {badge.label}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-[11px] text-slate-600">
                      {item.evidenceType || 'DIRECT_CONFIRMATION'}
                    </td>
                    <td className="p-3 text-slate-700 font-medium">
                      {matchedSource ? `${matchedSource.name} ${matchedSource.tier ? `(${matchedSource.tier.split('—')[0].trim()})` : ''}` : 'Primary Institutional Registries'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        /* View 2: Detailed Cards Mode */
        <div className="space-y-4">
          {filteredClaims.length === 0 ? (
            <div className="text-center py-6 text-xs text-slate-400">
              No claims match the selected filter.
            </div>
          ) : (
            filteredClaims.map((item, index) => {
              const badge = getVerdictBadge(item.verdict);
              const BadgeIcon = badge.icon;
              const matchedSources = sources.filter(s => item.sourceIds?.includes(s.id));

              return (
                <div
                  key={item.id || index}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300 hover:shadow-sm p-5 transition-all"
                >
                  
                  {/* Claim Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Claim #{index + 1}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        item.importance === 'HIGH' ? 'bg-amber-100 text-amber-800' : item.importance === 'MEDIUM' ? 'bg-slate-100 text-slate-700' : 'bg-slate-50 text-slate-500'
                      }`}>
                        {item.importance || 'HIGH'} Importance
                      </span>
                    </div>

                    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${badge.className}`}>
                      <BadgeIcon className="w-3.5 h-3.5" />
                      <span>{badge.label}</span>
                    </div>
                  </div>

                  {/* Claim Text */}
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 mb-3 leading-snug">
                    "{item.claim}"
                  </h4>

                  {/* Explanation & Evidence Grid */}
                  <div className="space-y-2.5 text-xs sm:text-sm">
                    
                    {/* Explanation */}
                    <div className="p-3 rounded-lg bg-white border border-slate-200/80">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        Evaluation & Verification Finding:
                      </div>
                      <p className="text-slate-700 leading-relaxed">
                        {item.explanation}
                      </p>
                    </div>

                    {/* Empirical Evidence */}
                    {item.evidence && (
                      <div className="p-3 rounded-lg bg-white border border-slate-200/80">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                          Direct Evidence Quote:
                        </div>
                        <p className="text-slate-700 leading-relaxed italic">
                          "{item.evidence}"
                        </p>
                      </div>
                    )}

                  </div>

                  {/* Matched Sources Citations */}
                  {matchedSources.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-200/60 flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-slate-400 font-medium flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        Corroborating Sources:
                      </span>
                      {matchedSources.map(src => (
                        <span
                          key={src.id}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium text-[11px]"
                        >
                          {src.name}
                        </span>
                      ))}
                    </div>
                  )}

                </div>
              );
            })
          )}
        </div>
      )}

    </div>
  );
};
