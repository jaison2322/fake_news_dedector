import React, { useState, useEffect, Component, ErrorInfo, ReactNode } from 'react';
import { FactCheckResult, ViewMode } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { NewsInput } from './components/NewsInput';
import { LoadingAnalysis } from './components/LoadingAnalysis';
import { ResultDashboard } from './components/ResultDashboard';
import { HistoryView } from './components/HistoryView';
import { DashboardView } from './components/DashboardView';
import { HowItWorksView } from './components/HowItWorksView';
import { SourcesDirectoryView } from './components/SourcesDirectoryView';
import { TestSuiteView } from './components/TestSuiteView';
import { Footer } from './components/Footer';
import { analyzeNewsContent } from './services/analyzer';
import { getStoredFactChecks, saveFactCheck, deleteFactCheck, clearAllHistory, resetToDemoData } from './services/storage';

// POLISH-1: React Error Boundary to catch render crashes gracefully
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error?: Error }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('TruthLens ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-8">
          <div className="max-w-md text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-100 flex items-center justify-center">
              <span className="text-3xl">⚠️</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Something went wrong</h1>
            <p className="text-slate-600 text-sm">
              TruthLens encountered an unexpected error. Please refresh the page to continue.
            </p>
            <p className="text-xs text-slate-400 font-mono bg-slate-100 p-2 rounded-lg break-all">
              {this.state.error?.message}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-brand-600 text-white rounded-xl font-semibold text-sm hover:bg-brand-700 transition-colors shadow-md"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// POLISH-4: View-to-title mapping
const VIEW_TITLES: Record<ViewMode, string> = {
  'home': 'TruthLens AI — Evidence-Based News Verification',
  'fact-check': 'Fact-Check Workspace — TruthLens AI',
  'results': 'Verification Results — TruthLens AI',
  'history': 'Check History — TruthLens AI',
  'dashboard': 'Analytics Dashboard — TruthLens AI',
  'how-it-works': 'How It Works — TruthLens AI',
  'sources': 'Sources Directory — TruthLens AI',
  'test-suite': 'Test Suite — TruthLens AI'
};

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [factChecks, setFactChecks] = useState<FactCheckResult[]>([]);
  const [activeResult, setActiveResult] = useState<FactCheckResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [prefillText, setPrefillText] = useState<string>('');
  const [prefillUrl, setPrefillUrl] = useState<string>('');
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  // Load stored fact-checks on initial mount
  useEffect(() => {
    const checks = getStoredFactChecks();
    setFactChecks(checks);
  }, []);

  // Scroll to top and update document title when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.title = VIEW_TITLES[currentView] || 'TruthLens AI';
  }, [currentView]);

  const handleNavigate = (view: ViewMode) => {
    setCurrentView(view);
  };

  const handleStartFactCheck = () => {
    setPrefillText('');
    setPrefillUrl('');
    setCurrentView('fact-check');
  };

  const handleAnalyze = async (text: string, url?: string, mode: 'turbo' | 'deep' = 'deep') => {
    setIsLoading(true);
    setCurrentStepIndex(0);
    setAnalysisError(null);

    try {
      const result = await analyzeNewsContent({
        text,
        sourceUrl: url,
        mode,
        onStepProgress: (stepIndex) => {
          setCurrentStepIndex(stepIndex);
        }
      });

      // Save to persistence
      saveFactCheck(result);
      setFactChecks(getStoredFactChecks());
      setActiveResult(result);
      setIsLoading(false);
      setCurrentView('results');
    } catch (err) {
      console.error('Analysis error:', err);
      setIsLoading(false);
      setAnalysisError('Analysis failed. Please check your input and try again.');
      setTimeout(() => setAnalysisError(null), 6000);
    }
  };

  const handleSelectFactCheck = (item: FactCheckResult) => {
    setActiveResult(item);
    setCurrentView('results');
  };

  const handleDeleteFactCheck = (id: string) => {
    const updated = deleteFactCheck(id);
    setFactChecks(updated);
    if (activeResult?.id === id) {
      setActiveResult(null);
    }
  };

  const handleClearHistory = () => {
    clearAllHistory();
    setFactChecks([]);
    setActiveResult(null);
  };

  const handleResetDemoData = () => {
    const demos = resetToDemoData();
    setFactChecks(demos);
  };

  return (
    <ErrorBoundary>
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-brand-500 selection:text-white">
      
      {/* Analysis Error Toast */}
      {analysisError && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-fadeIn">
          <div className="bg-rose-600 text-white px-6 py-3 rounded-xl shadow-xl text-sm font-medium flex items-center gap-2">
            <span>⚠️</span>
            {analysisError}
            <button onClick={() => setAnalysisError(null)} className="ml-2 text-rose-200 hover:text-white font-bold">×</button>
          </div>
        </div>
      )}
      
      {/* Top Navigation */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        savedChecksCount={factChecks.length}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* Loading State Overlay */}
        {isLoading ? (
          <LoadingAnalysis currentStepIndex={currentStepIndex} />
        ) : (
          <>
            {/* 1. Home Landing Page */}
            {currentView === 'home' && (
              <div className="animate-fadeIn space-y-4">
                <Hero
                  onStartFactCheck={handleStartFactCheck}
                  onViewHowItWorks={() => setCurrentView('how-it-works')}
                  onSelectSample={(txt, u) => {
                    setPrefillText(txt);
                    setPrefillUrl(u || '');
                    handleAnalyze(txt, u);
                  }}
                />

                <NewsInput
                  initialText={prefillText}
                  initialUrl={prefillUrl}
                  onAnalyze={handleAnalyze}
                  isLoading={isLoading}
                />
              </div>
            )}

            {/* 2. Fact Check Workspace */}
            {currentView === 'fact-check' && (
              <div className="animate-fadeIn pt-4 pb-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-2 text-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-3 py-1 rounded-full border border-brand-200">
                    Live Fact-Checking Workspace
                  </span>
                </div>
                <NewsInput
                  initialText={prefillText}
                  initialUrl={prefillUrl}
                  onAnalyze={handleAnalyze}
                  isLoading={isLoading}
                />
              </div>
            )}

            {/* 3. Result Dashboard View */}
            {currentView === 'results' && activeResult && (
              <ResultDashboard
                factCheck={activeResult}
                onCheckAnother={() => {
                  setPrefillText('');
                  setPrefillUrl('');
                  setCurrentView('fact-check');
                }}
                onViewHistory={() => setCurrentView('history')}
              />
            )}

            {/* 4. History Page */}
            {currentView === 'history' && (
              <HistoryView
                factChecks={factChecks}
                onSelectFactCheck={handleSelectFactCheck}
                onDeleteFactCheck={handleDeleteFactCheck}
                onClearHistory={handleClearHistory}
                onResetDemoData={handleResetDemoData}
                onStartNewCheck={handleStartFactCheck}
              />
            )}

            {/* 5. Analytics Dashboard */}
            {currentView === 'dashboard' && (
              <DashboardView
                factChecks={factChecks}
                onSelectFactCheck={handleSelectFactCheck}
                onStartNewCheck={handleStartFactCheck}
              />
            )}

            {/* 6. How It Works View */}
            {currentView === 'how-it-works' && (
              <HowItWorksView
                onStartCheck={handleStartFactCheck}
              />
            )}

            {/* 7. Sources Credibility Directory */}
            {currentView === 'sources' && (
              <SourcesDirectoryView
                onStartCheck={handleStartFactCheck}
              />
            )}

            {/* 8. Automated Test Suite View */}
            {currentView === 'test-suite' && (
              <TestSuiteView
                onSelectResult={(result) => {
                  setActiveResult(result);
                  setCurrentView('results');
                }}
                onStartNewCheck={handleStartFactCheck}
              />
            )}
          </>
        )}

      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
    </ErrorBoundary>
  );
};
