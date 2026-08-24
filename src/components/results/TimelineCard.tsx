import React from 'react';
import { TimelineEvent } from '../../types';
import { Clock, CheckCircle2, Flame, BookOpen, GitCommit } from 'lucide-react';

interface TimelineCardProps {
  timeline: TimelineEvent[];
}

export const TimelineCard: React.FC<TimelineCardProps> = ({ timeline }) => {
  if (!timeline || timeline.length === 0) return null;

  const getEventIcon = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'origin':
        return { icon: BookOpen, bg: 'bg-blue-500 text-white' };
      case 'research':
        return { icon: GitCommit, bg: 'bg-indigo-500 text-white' };
      case 'viral':
        return { icon: Flame, bg: 'bg-rose-500 text-white' };
      case 'current':
      default:
        return { icon: CheckCircle2, bg: 'bg-emerald-500 text-white' };
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-7">
      
      {/* Header */}
      <div className="flex items-center gap-2 mb-6 pb-3 border-b border-slate-100">
        <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
          <Clock className="w-4 h-4" />
        </span>
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">
            Chronological Timeline
          </h3>
          <p className="text-xs text-slate-500">
            Evolution from original peer discovery to viral distortion and current consensus
          </p>
        </div>
      </div>

      {/* Timeline Steps */}
      <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
        {timeline.map((item, idx) => {
          const config = getEventIcon(item.type);
          const Icon = config.icon;

          return (
            <div key={idx} className="relative group">
              
              {/* Timeline marker node */}
              <div className={`absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 sm:w-8 sm:h-8 rounded-full ${config.bg} flex items-center justify-center shadow-sm border-2 border-white group-hover:scale-110 transition-transform`}>
                <Icon className="w-3 h-3 sm:w-4 sm:h-4" />
              </div>

              {/* Event Content */}
              <div className="bg-slate-50/70 rounded-xl p-4 border border-slate-200/70 hover:bg-white hover:border-slate-300 transition-all">
                <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                  <span className="text-xs font-bold text-brand-600 uppercase tracking-wider">
                    {item.dateOrYear}
                  </span>
                  <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-slate-200/70 text-slate-600">
                    {item.type}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-1">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
