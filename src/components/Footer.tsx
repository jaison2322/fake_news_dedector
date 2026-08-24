import React from 'react';
import { ShieldCheck, Heart, Sparkles, ExternalLink } from 'lucide-react';
import { ViewMode } from '../types';

interface FooterProps {
  onNavigate: (view: ViewMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20 pt-12 pb-8 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10 pb-8 border-b border-slate-100">
          
          {/* Col 1: Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center shadow-sm">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-slate-900">
                Truth<span className="text-brand-600">Lens</span> AI
              </span>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed max-w-md mb-4">
              TruthLens AI is an evidence-grounded news verification and misinformation detection platform. We analyze claims against primary registries, scientific databases, and official authorities to deliver objective, calibrated truth.
            </p>
            <div className="text-[11px] text-slate-400">
              © {new Date().getFullYear()} TruthLens AI • Advancing Information Integrity
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-3">
              Platform Views
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-brand-600 transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('fact-check')}
                  className="hover:text-brand-600 transition-colors"
                >
                  Fact Check Workspace
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('history')}
                  className="hover:text-brand-600 transition-colors"
                >
                  Fact Check History
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-brand-600 transition-colors"
                >
                  Intelligence Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Principles */}
          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px] mb-3">
              Standards & Transparency
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigate('how-it-works')}
                  className="hover:text-brand-600 transition-colors"
                >
                  Verification Pipeline
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('sources')}
                  className="hover:text-brand-600 transition-colors"
                >
                  Source Credibility Rubric
                </button>
              </li>
              <li className="text-slate-400">
                Non-Partisan Commitment
              </li>
              <li className="text-slate-400">
                Zero Hallucination Protocol
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Disclaimer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-400 text-[11px]">
          <div>
            TruthLens AI evaluations reflect the state of available empirical evidence at the time of verification.
          </div>
          <div className="flex items-center gap-1">
            <span>Built for truth & clarity</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
