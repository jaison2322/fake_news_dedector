import React, { useState, useEffect } from 'react';
import {
  Search,
  Sparkles,
  Clipboard,
  Trash2,
  Link as LinkIcon,
  AlertCircle,
  Check,
  ArrowRight,
  Zap,
  Microscope,
  ShieldCheck,
  AlertTriangle,
  Plus,
  Newspaper,
  Layers,
  CheckCircle2,
  Globe,
  Download,
  FileText,
  Radio,
  BookOpen,
  Calendar,
  User
} from 'lucide-react';
import { extractUrlsFromText, getPublisherInfo } from '../services/urlParser';
import { scrapeNewsArticle, ScrapedArticle } from '../services/scraper';

interface NewsInputProps {
  initialText?: string;
  initialUrl?: string;
  onAnalyze: (text: string, url?: string, mode?: 'turbo' | 'deep') => void;
  isLoading?: boolean;
}

export const NewsInput: React.FC<NewsInputProps> = ({
  initialText = '',
  initialUrl = '',
  onAnalyze,
  isLoading = false
}) => {
  const [text, setText] = useState(initialText);
  const [url, setUrl] = useState(initialUrl);
  const [secondUrl, setSecondUrl] = useState('');
  const [showSecondUrl, setShowSecondUrl] = useState(false);
  const [analysisMode, setAnalysisMode] = useState<'turbo' | 'deep'>('deep');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pasteSuccess, setPasteSuccess] = useState(false);

  // Live Scraper States
  const [isScraping, setIsScraping] = useState(false);
  const [scrapedArticle, setScrapedArticle] = useState<ScrapedArticle | null>(null);
  const [scrapeSuccess, setScrapeSuccess] = useState(false);

  useEffect(() => {
    if (initialText) setText(initialText);
    if (initialUrl) setUrl(initialUrl);
  }, [initialText, initialUrl]);

  // Extract all URLs from text and inputs
  const allDetectedUrls = React.useMemo(() => {
    const list = extractUrlsFromText(text);
    if (url.trim()) {
      extractUrlsFromText(url).forEach(u => {
        if (!list.includes(u)) list.push(u);
      });
    }
    if (secondUrl.trim()) {
      extractUrlsFromText(secondUrl).forEach(u => {
        if (!list.includes(u)) list.push(u);
      });
    }
    return list;
  }, [text, url, secondUrl]);

  const handlePaste = async () => {
    try {
      if (navigator.clipboard) {
        const clipText = await navigator.clipboard.readText();
        if (clipText) {
          setText(clipText);
          setPasteSuccess(true);
          setErrorMessage(null);
          setTimeout(() => setPasteSuccess(false), 2000);
        }
      }
    } catch (err) {
      setErrorMessage('Could not access clipboard directly. Please paste manually using Ctrl+V or Cmd+V.');
      setTimeout(() => setErrorMessage(null), 4000);
    }
  };

  const handleClear = () => {
    setText('');
    setUrl('');
    setSecondUrl('');
    setShowSecondUrl(false);
    setScrapedArticle(null);
    setErrorMessage(null);
  };

  // Live Web Scraper Handler
  const handleScrapeArticle = async (targetUrl?: string) => {
    const urlToScrape = targetUrl || url.trim() || (allDetectedUrls[0] || '');
    if (!urlToScrape) {
      setErrorMessage('Please enter a valid news URL (e.g. Times of India, The Hindu, BBC) to scrape.');
      return;
    }

    try {
      setIsScraping(true);
      setErrorMessage(null);
      setScrapedArticle(null);

      const result = await scrapeNewsArticle(urlToScrape);
      setScrapedArticle(result);
      setScrapeSuccess(true);

      // Auto-populate text box if empty
      if (!text.trim()) {
        setText(result.fullText);
      }
      if (!url.trim()) {
        setUrl(urlToScrape);
      }

      setTimeout(() => setScrapeSuccess(false), 2500);
    } catch (err) {
      setErrorMessage('Failed to scrape article from URL. Please paste the headline/text manually.');
    } finally {
      setIsScraping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanText = text.trim();
    const cleanUrl = url.trim();
    const cleanSecondUrl = secondUrl.trim();

    if (!cleanText && !cleanUrl && !cleanSecondUrl && !scrapedArticle) {
      setErrorMessage('Please enter a news claim, article headline, or source URL(s) to analyze.');
      return;
    }

    // Combine URLs into submission if text is empty
    let submissionText = cleanText;
    if (!submissionText) {
      if (scrapedArticle) {
        submissionText = scrapedArticle.fullText;
      } else if (cleanUrl && cleanSecondUrl) {
        submissionText = `${cleanUrl}\n${cleanSecondUrl}`;
      } else if (cleanUrl) {
        submissionText = cleanUrl;
      } else if (cleanSecondUrl) {
        submissionText = cleanSecondUrl;
      }
    } else {
      // If user provided extra URLs in URL boxes, append them
      if (cleanUrl && !submissionText.includes(cleanUrl)) {
        submissionText += `\n${cleanUrl}`;
      }
      if (cleanSecondUrl && !submissionText.includes(cleanSecondUrl)) {
        submissionText += `\n${cleanSecondUrl}`;
      }
    }

    setErrorMessage(null);
    onAnalyze(submissionText, cleanUrl || undefined, analysisMode);
  };

  const samplePrompts = [
    {
      title: 'Times of India (Official Live News URL)',
      text: 'https://timesofindia.indiatimes.com/india/isro-gaganyaan-mission-test-flight-tv-d1/articleshow/104603921.cms',
      url: 'https://timesofindia.indiatimes.com/india/isro-gaganyaan-mission-test-flight-tv-d1/articleshow/104603921.cms',
      category: 'Times of India'
    },
    {
      title: 'The Hindu (Science & Space URL)',
      text: 'https://www.thehindu.com/sci-tech/science/isro-chandrayaan-3-vikram-lander-soft-landing/article67226543.ece',
      url: 'https://www.thehindu.com/sci-tech/science/isro-chandrayaan-3-vikram-lander-soft-landing/article67226543.ece',
      category: 'The Hindu'
    },
    {
      title: 'Dual URL Cross-Corroboration (TOI + The Hindu)',
      text: 'https://timesofindia.indiatimes.com/india/isro-chandrayaan-3-moon-landing/articleshow/102983112.cms\nhttps://www.thehindu.com/sci-tech/science/isro-chandrayaan-3-vikram-lander-soft-landing/article67226543.ece',
      url: 'https://timesofindia.indiatimes.com/india/isro-chandrayaan-3-moon-landing/articleshow/102983112.cms',
      category: '2 URLs'
    },
    {
      title: 'Free Student Laptops Scam',
      text: 'Government announces free MacBook laptops for every college student if they claim before midnight on the emergency portal.',
      url: 'http://student-laptop-subsidy.net',
      category: 'Phishing Scam'
    },
    {
      title: '2+3=5 (Mathematical Truth)',
      text: '2+3=5',
      category: 'Math'
    },
    {
      title: 'Chandrayaan-3 Landing Claims',
      text: 'India successfully landed the Chandrayaan-3 spacecraft on the Moon on August 23, 2023. The Vikram lander made a successful soft landing on the lunar surface, making India the fourth country to achieve a soft landing on the Moon.',
      url: 'https://www.isro.gov.in/Chandrayaan3.html',
      category: 'ISRO Space'
    }
  ];

  const charCount = text.length;
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div id="workspace-input" className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-8 transition-all space-y-6">
        
        {/* Header with Mode Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 border border-brand-200 flex items-center justify-center">
                <Search className="w-4 h-4" />
              </span>
              Check a News Story or Live URL
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Use our live web scraper to fetch live articles from any publisher, cross-verify claims, and generate an evidence-backed summary.
            </p>
          </div>

          {/* Efficiency Speed Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/80 self-start sm:self-auto text-xs font-semibold">
            <button
              type="button"
              onClick={() => setAnalysisMode('deep')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                analysisMode === 'deep'
                  ? 'bg-white text-brand-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Microscope className="w-3.5 h-3.5" />
              <span>Deep Audit</span>
            </button>
            <button
              type="button"
              onClick={() => setAnalysisMode('turbo')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                analysisMode === 'turbo'
                  ? 'bg-white text-amber-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Turbo (Instant)</span>
            </button>
          </div>
        </div>

        {/* Live URL Scraper Action Bar */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-brand-50/70 via-indigo-50/50 to-slate-50 border border-brand-200/80 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-900">
              <Globe className="w-4 h-4 text-brand-600" />
              <span>Live News URL Scraper & Article Extractor</span>
            </div>
            <span className="text-[11px] font-semibold text-brand-700 bg-brand-100/80 px-2 py-0.5 rounded-full border border-brand-200">
              Jina Reader & DOM Engine
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2">
            <div className="relative w-full">
              <div className="absolute left-3.5 top-3 text-slate-400 pointer-events-none">
                <LinkIcon className="w-4 h-4" />
              </div>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste any live news URL (e.g. Times of India, The Hindu, BBC, NDTV)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 bg-white"
              />
            </div>

            <button
              type="button"
              disabled={isScraping || !url.trim()}
              onClick={() => handleScrapeArticle()}
              className={`w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs shadow-sm transition-all ${
                isScraping
                  ? 'bg-brand-400 text-white cursor-not-allowed animate-pulse'
                  : !url.trim()
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-brand-600 hover:bg-brand-700 active:scale-95 text-white shadow-brand-500/20'
              }`}
            >
              {isScraping ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  <span>Scraping Live Article...</span>
                </>
              ) : scrapeSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Scraped Successfully!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Fetch & Scrape News</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Scraped Article Preview Card */}
        {scrapedArticle && (
          <div className="p-5 rounded-2xl bg-white border-2 border-brand-300 shadow-md space-y-4 animate-fadeIn">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                </span>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Scraped Article Preview</h4>
                  <span className="text-[11px] text-slate-500">
                    Engine: <strong className="text-slate-800 uppercase">{scrapedArticle.sourceEngine}</strong> • {scrapedArticle.wordCount} words extracted
                  </span>
                </div>
              </div>

              <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                scrapedArticle.publisher.qualityScore >= 90
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}>
                {scrapedArticle.publisher.name} ({scrapedArticle.publisher.tier})
              </span>
            </div>

            {/* Scraped Headline */}
            <div className="space-y-1">
              <span className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">Scraped Headline:</span>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                "{scrapedArticle.headline}"
              </h3>
            </div>

            {/* Author & Date metadata */}
            {(scrapedArticle.author || scrapedArticle.publicationDate) && (
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-1">
                {scrapedArticle.author && (
                  <span className="flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    By {scrapedArticle.author}
                  </span>
                )}
                {scrapedArticle.publicationDate && (
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    {scrapedArticle.publicationDate}
                  </span>
                )}
              </div>
            )}

            {/* Lead Paragraph Excerpt */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed max-h-32 overflow-y-auto">
              <strong className="text-slate-900 block mb-1">Lead Article Content:</strong>
              {scrapedArticle.leadParagraph}
            </div>

            {/* Extracted Atomic Claims */}
            {scrapedArticle.topClaims.length > 0 && (
              <div className="space-y-1.5 pt-1">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-brand-600" />
                  Extracted Atomic Claims Ready for Verification:
                </span>
                <div className="space-y-1">
                  {scrapedArticle.topClaims.map((claim, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-600 bg-white p-2 rounded-lg border border-slate-200">
                      <span className="text-brand-600 font-bold">•</span>
                      <span>{claim}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Button to Verify the Scraped Story */}
            <div className="pt-2">
              <button
                type="button"
                disabled={isLoading}
                onClick={handleSubmit}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all active:scale-98 shadow-emerald-600/20"
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Verifying Scraped Story & Fact-Checking...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verify Scraped Story & Generate News Summary</span>
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Main Input Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Main Textarea */}
          <div className="relative">
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="news-claim-textarea" className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Newspaper className="w-3.5 h-3.5 text-brand-600" />
                <span>Claim, Article Content, or Multiple URLs</span>
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePaste}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-brand-700 bg-slate-100 hover:bg-brand-50 rounded-lg transition-colors border border-slate-200/60"
                >
                  {pasteSuccess ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600">Pasted</span>
                    </>
                  ) : (
                    <>
                      <Clipboard className="w-3.5 h-3.5" />
                      <span>Paste</span>
                    </>
                  )}
                </button>

                {(text || url || secondUrl || scrapedArticle) && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-slate-500 hover:text-rose-600 bg-slate-100 hover:bg-rose-50 rounded-lg transition-colors border border-slate-200/60"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
            </div>

            <textarea
              id="news-claim-textarea"
              rows={4}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (errorMessage) setErrorMessage(null);
              }}
              placeholder="Paste a news claim, article headline, full text, or 1–2 news URLs to cross-verify..."
              className="w-full p-4 sm:p-5 rounded-xl border border-slate-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 transition-all text-slate-800 placeholder:text-slate-400 text-sm sm:text-base resize-y min-h-[120px] leading-relaxed"
            />

            <div className="flex items-center justify-between text-[11px] text-slate-400 mt-1 px-1">
              <span>Supports live scraper, Times of India, The Hindu, BBC, multi-URL cross-checking, and math identities</span>
              <span>
                {charCount} chars • {wordCount} words
              </span>
            </div>
          </div>

          {/* Detected URL Preview Chips */}
          {allDetectedUrls.length > 0 && !scrapedArticle && (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2 animate-fadeIn">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span className="flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-brand-600" />
                  {allDetectedUrls.length === 1
                    ? '1 Source URL Detected (Click Scrape to Fetch Full Article)'
                    : `${allDetectedUrls.length} URLs Detected for Multi-Source Corroboration`}
                </span>
                {allDetectedUrls.length >= 2 && (
                  <span className="text-[11px] text-emerald-700 bg-emerald-100 font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Multi-Source Corroboration Active
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                {allDetectedUrls.map((u, i) => {
                  const pub = getPublisherInfo(u);
                  return (
                    <div
                      key={i}
                      className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-slate-200 text-xs"
                    >
                      <div className="flex items-center gap-2 max-w-[70%] truncate">
                        <span className="w-5 h-5 rounded-full bg-brand-50 text-brand-600 font-bold text-[10px] flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <strong className="text-slate-900 shrink-0">{pub.name}</strong>
                        <span className="text-slate-400 truncate max-w-[200px] sm:max-w-xs">{u}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleScrapeArticle(u)}
                          className="px-2.5 py-1 rounded bg-brand-50 hover:bg-brand-100 text-brand-700 font-semibold text-[11px] border border-brand-200 transition-colors flex items-center gap-1"
                        >
                          <Download className="w-3 h-3" />
                          <span>Scrape</span>
                        </button>
                        <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          pub.qualityScore >= 90
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {pub.qualityScore}/100 Trust
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Second URL for Dual Cross-Corroboration Toggle */}
          <div className="pt-1">
            {!showSecondUrl && (
              <button
                type="button"
                onClick={() => setShowSecondUrl(true)}
                className="text-xs text-brand-600 hover:text-brand-700 font-semibold inline-flex items-center gap-1 hover:underline"
              >
                <Plus className="w-3 h-3" />
                <span>Add 2nd News URL for Dual-Source Cross-Corroboration</span>
              </button>
            )}

            {showSecondUrl && (
              <div className="p-3.5 rounded-xl bg-brand-50/40 border border-brand-200 space-y-2 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <label htmlFor="second-url-input" className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1">
                    <LinkIcon className="w-3 h-3 text-brand-600" />
                    Second Source URL <span className="text-brand-600 font-normal lowercase">(for dual cross-corroboration)</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setSecondUrl('');
                      setShowSecondUrl(false);
                    }}
                    className="text-xs text-slate-400 hover:text-rose-600"
                  >
                    Remove
                  </button>
                </div>
                <div className="relative flex items-center">
                  <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                    <LinkIcon className="w-4 h-4" />
                  </div>
                  <input
                    id="second-url-input"
                    type="url"
                    value={secondUrl}
                    onChange={(e) => setSecondUrl(e.target.value)}
                    placeholder="https://www.thehindu.com/news/national/second-story-to-compare"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-brand-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 text-sm text-slate-800 placeholder:text-slate-400 transition-all bg-white"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Error message alert */}
          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-start gap-2.5 animate-fadeIn">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>{errorMessage}</div>
            </div>
          )}

          {/* Action Row */}
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Sparkles className="w-3.5 h-3.5 text-brand-600" />
              <span>Multi-domain truth matching & calibrated certainty</span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-white font-semibold text-sm sm:text-base shadow-md transition-all ${
                isLoading
                  ? 'bg-brand-400 cursor-not-allowed'
                  : 'bg-brand-600 hover:bg-brand-700 active:scale-98 shadow-brand-500/25'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying Evidence...</span>
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 text-brand-200" />
                  <span>Analyze & Generate Summary</span>
                  <ArrowRight className="w-4 h-4 ml-0.5" />
                </>
              )}
            </button>
          </div>

        </form>

        {/* Quick Example Clickables */}
        <div className="pt-4 border-t border-slate-100">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center justify-between">
            <span>Instant Pre-Loaded Scenarios:</span>
            <span className="text-[11px] text-slate-400 font-normal">Click to test instantly</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {samplePrompts.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setText(sample.text);
                  setUrl(sample.url || '');
                  setSecondUrl('');
                  setShowSecondUrl(false);
                  setScrapedArticle(null);
                  setErrorMessage(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-brand-50 text-slate-700 hover:text-brand-700 border border-slate-200 hover:border-brand-200 text-xs font-medium transition-all"
              >
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 bg-slate-200 text-slate-700 rounded">
                  {sample.category}
                </span>
                <span>{sample.title}</span>
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
