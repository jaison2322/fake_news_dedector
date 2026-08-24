import React from 'react';
import { FileText, ExternalLink, Calendar, Link as LinkIcon, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import { ClaimItem } from '../../types';
import { getPublisherInfo } from '../../services/urlParser';

interface OriginalClaimCardProps {
  headline: string;
  text: string;
  sourceUrl?: string;
  sourceUrls?: string[];
  dateChecked: string;
  claims: ClaimItem[];
  demoBadge?: boolean;
}

export const OriginalClaimCard: React.FC<OriginalClaimCardProps> = ({
  headline,
  text,
  sourceUrl,
  sourceUrls,
  dateChecked,
  claims,
  demoBadge
}) => {
  const formattedDate = new Date(dateChecked).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const activeUrls = sourceUrls && sourceUrls.length > 0
    ? sourceUrls
    : sourceUrl
    ? [sourceUrl]
    : [];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-7 space-y-4">
      
      {/* Card Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
            <FileText className="w-4 h-4" />
          </span>
          <h3 className="text-base font-bold text-slate-900">
            Original Submitted Content
          </h3>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-500">
          {demoBadge && (
            <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200 font-semibold text-[11px]">
              Demo Case
            </span>
          )}

          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            {formattedDate}
          </span>
        </div>
      </div>

      {/* Original Headline */}
      {headline && (
        <h4 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
          "{headline}"
        </h4>
      )}

      {/* Original Full Text */}
      <div className="bg-slate-50/80 rounded-xl p-4 sm:p-5 border border-slate-200/70 text-slate-700 text-sm sm:text-base leading-relaxed break-words">
        {text}
      </div>

      {/* Submitted URLs with Publisher Trust Badges */}
      {activeUrls.length > 0 && (
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
          <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-brand-600" />
            <span>
              {activeUrls.length === 1 ? 'Analyzed Source Publication:' : `${activeUrls.length} Cross-Referenced Source Publications:`}
            </span>
          </div>

          <div className="space-y-1.5">
            {activeUrls.map((u, i) => {
              const pub = getPublisherInfo(u);
              return (
                <div
                  key={i}
                  className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-slate-200 text-xs"
                >
                  <div className="flex items-center gap-2 max-w-[75%] truncate">
                    <span className="w-5 h-5 rounded-full bg-brand-50 text-brand-700 font-bold text-[10px] flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="font-bold text-slate-900 shrink-0">{pub.name}</span>
                    <a
                      href={u}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-600 hover:text-brand-800 hover:underline flex items-center gap-1 truncate max-w-[200px] sm:max-w-md"
                    >
                      <span className="truncate">{u}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>

                  <span className={`px-2 py-0.5 rounded text-[11px] font-semibold flex items-center gap-1 ${
                    pub.qualityScore >= 90
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    <ShieldCheck className="w-3 h-3" />
                    {pub.tier} ({pub.qualityScore}/100)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Metadata & Identified Claims Tagging */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-500">
        <span className="text-slate-400">
          {activeUrls.length > 0 ? `${activeUrls.length} link(s) indexed` : 'Direct text submission'}
        </span>

        <div className="flex items-center gap-1.5 font-medium text-slate-600">
          <Sparkles className="w-3.5 h-3.5 text-brand-600" />
          <span>{claims.length} atomic claims extracted for analysis</span>
        </div>
      </div>

    </div>
  );
};
