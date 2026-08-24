import React, { useState } from 'react';
import { FACT_CHECK_TEST_SUITE, runFactCheckTestSuite, TestCaseItem } from '../services/testCases';
import { FactCheckResult } from '../types';
import { Play, CheckCircle2, XCircle, Loader2, Sparkles, Terminal, ArrowRight, ShieldCheck } from 'lucide-react';

interface TestSuiteViewProps {
  onSelectResult: (result: FactCheckResult) => void;
  onStartNewCheck: () => void;
}

export const TestSuiteView: React.FC<TestSuiteViewProps> = ({ onSelectResult, onStartNewCheck }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<{ test: TestCaseItem; result: FactCheckResult; passed: boolean; message: string }[] | null>(null);

  const handleRunTests = async () => {
    setIsRunning(true);
    try {
      const { results } = await runFactCheckTestSuite();
      setTestResults(results);
    } catch (e) {
      console.error(e);
    } finally {
      setIsRunning(false);
    }
  };

  const allPassed = testResults && testResults.every(r => r.passed);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Terminal className="w-3.5 h-3.5" />
            <span>Verification Test Suite</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Automated Fact-Checking Verification Suite
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Validates Chandrayaan-3 true landing, lunar hoaxes, math axiomatic proofs, old news, and insufficient evidence handling.
          </p>
        </div>

        <button
          onClick={handleRunTests}
          disabled={isRunning}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-md transition-all active:scale-95 disabled:bg-slate-300 self-start sm:self-auto"
        >
          {isRunning ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Running {FACT_CHECK_TEST_SUITE.length} Tests...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-white" />
              <span>Run All Test Cases</span>
            </>
          )}
        </button>
      </div>

      {/* Test Status Banner */}
      {testResults && (
        <div className={`p-5 rounded-2xl border-2 flex items-center justify-between gap-4 animate-fadeIn ${
          allPassed 
            ? 'bg-emerald-50 border-emerald-300 text-emerald-950' 
            : 'bg-amber-50 border-amber-300 text-amber-950'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              allPassed ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
            }`}>
              {allPassed ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
            </div>
            <div>
              <h3 className="font-bold text-base">
                {allPassed ? 'All 7 Verification Tests Passed Successfully!' : 'Some Tests Failed'}
              </h3>
              <p className="text-xs text-slate-600">
                Chandrayaan-3 classified as TRUE (Very Strong evidence), hoaxes rejected as FALSE, and UNVERIFIED safely distinguished from FALSE.
              </p>
            </div>
          </div>

          <span className="text-xs font-mono font-bold px-3 py-1 bg-white rounded-lg border border-slate-200">
            {testResults.filter(r => r.passed).length}/{testResults.length} Passed
          </span>
        </div>
      )}

      {/* Test Cases List */}
      <div className="space-y-4">
        {FACT_CHECK_TEST_SUITE.map((test, idx) => {
          const resultItem = testResults?.find(r => r.test.id === test.id);
          const isPassed = resultItem?.passed;

          return (
            <div
              key={test.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-5 sm:p-6 transition-all hover:border-brand-200"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                    #{idx + 1}
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                    {test.name}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    Expected: {test.expectedVerdict.join('/')}
                  </span>
                  {resultItem && (
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      isPassed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}>
                      {isPassed ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <XCircle className="w-3.5 h-3.5 text-rose-600" />}
                      <span>{isPassed ? 'PASSED' : 'FAILED'}</span>
                    </span>
                  )}
                </div>
              </div>

              <p className="text-xs text-slate-500 mb-3">
                {test.description}
              </p>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-700 font-mono mb-3 leading-relaxed">
                "{test.input}"
              </div>

              {resultItem && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 text-xs">
                  <div className="text-slate-600">
                    <strong>Result:</strong> {resultItem.result.verdict} ({resultItem.result.confidence}% Confidence • {resultItem.result.evidenceStrength} Evidence)
                  </div>

                  <button
                    onClick={() => onSelectResult(resultItem.result)}
                    className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-800"
                  >
                    <span>View Full Analysis</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
