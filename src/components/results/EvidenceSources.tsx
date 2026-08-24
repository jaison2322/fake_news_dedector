import React, { useState } from 'react';
import { EvidenceSource, SourceCategory } from '../../types';
import { BookOpen, ExternalLink, ShieldCheck, Star, Calendar, Quote, CheckCircle, Globe } from 'lucide-react';

interface EvidenceSourcesProps {
  sources: EvidenceSource[];
}

export const EvidenceSources: React.FC<EvidenceSourcesProps> = ({ sources }) => {
  const [selectedSource, setSelectedSource] = useState<EvidenceSource | null>(null);

  const getCategoryBadge = (category: SourceCategory) => {
    switch (category) {
      case 'Scientific Institution':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Government Agency':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Academic Research':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'Established News Organization':
        return 'bg-slate-100 text-slate-700 border-slate-200';
      case 'Fact-Checking Organization':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Official Organization':
      case 'Primary Source':
      default:
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-7">
      
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <BookOpen className="w-4 h-4" />
          </span>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Evidence & Reliable Sources
            </h3>
            <p className="text-xs text-slate-500">
              Corroborated against verified primary institutions, scientific databases, and official registries
            </p>
          </div>
        </div>

        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
          {sources.length} Sources
        </span>
      </div>

      {/* Sources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sources.map((source, index) => (
          <div
            key={source.id || index}
            className="rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-brand-200 hover:shadow-sm p-5 transition-all flex flex-col justify-between"
          >
            <div>
              
              {/* Category & Reliability Rating */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-semibold border ${getCategoryBadge(source.category)}`}>
                  {source.category}
                </span>

                <div className="flex items-center gap-1 text-amber-500 text-xs font-bold" title="Source Reliability Rating">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] text-slate-700 ml-1">High Reliability</span>
                </div>
              </div>

              {/* Source Name & Document Title */}
              <h4 className="font-bold text-slate-900 text-sm mb-1 leading-snug">
                {source.name}
              </h4>
              <p className="text-xs text-slate-600 mb-3 line-clamp-2 italic font-medium">
                "{source.title}"
              </p>

              {/* Relevant Quote Excerpt */}
              {source.relevantQuote && (
                <div className="p-3 rounded-lg bg-white border border-slate-200/70 text-xs text-slate-700 mb-3 relative">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 flex items-center gap-1">
                    <Quote className="w-3 h-3 text-slate-400" />
                    Relevant Evidence Excerpt:
                  </div>
                  <p className="italic leading-relaxed text-slate-600">
                    "{source.relevantQuote}"
                  </p>
                </div>
              )}

              {/* Reliability Explanation */}
              <div className="text-[11px] text-slate-500 mb-3 flex items-start gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{source.reliabilityReason}</span>
              </div>

            </div>

            {/* Bottom Actions & Meta */}
            <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs">
              <span className="text-slate-400 flex items-center gap-1 text-[11px]">
                <Calendar className="w-3 h-3" />
                {source.publicationDate || 'Recent'}
              </span>

              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-brand-50 hover:bg-brand-100 text-brand-700 font-semibold text-xs transition-colors"
              >
                <span>View Source</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
