import React, { useState } from 'react';
import { FactCheckResult, ChatMessage } from '../../types';
import { MessageSquare, Send, Sparkles, Bot, User, CornerDownRight, CheckCircle2, Shield } from 'lucide-react';
import { answerFactCheckQuestion } from '../../services/analyzer';

interface AskAIFollowUpProps {
  factCheck: FactCheckResult;
}

export const AskAIFollowUp: React.FC<AskAIFollowUpProps> = ({ factCheck }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-msg',
      role: 'assistant',
      content: `Hello! I am your TruthLens Evidence Assistant. I can answer questions specifically about this verification report using the ${factCheck.sourcesCheckedCount} sources and ${factCheck.claims.length} claims we analyzed.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputQuery, setInputQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sampleQuestions = [
    'Why is this claim false?',
    'Which source is most reliable?',
    'What evidence supports the correction?',
    'Can you explain this in simple language?',
    'What information is still uncertain?'
  ];

  const handleSend = (queryText: string) => {
    const q = queryText.trim();
    if (!q || isTyping) return;

    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      role: 'user',
      content: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    setTimeout(() => {
      const { answer, sourcesUsed } = answerFactCheckQuestion(factCheck, q);
      const assistantMsg: ChatMessage = {
        id: 'asst-' + Date.now(),
        role: 'assistant',
        content: answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sourcesUsed
      };

      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 450);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-card p-6 sm:p-7">
      
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
            <MessageSquare className="w-4 h-4" />
          </span>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Ask About This Fact Check
            </h3>
            <p className="text-xs text-slate-500">
              Inquire further using evidence collected during verification
            </p>
          </div>
        </div>

        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 border border-brand-200">
          Strictly Grounded
        </span>
      </div>

      {/* Suggested Quick Questions */}
      <div className="mb-4">
        <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
          Quick Inquiries:
        </div>
        <div className="flex flex-wrap gap-1.5">
          {sampleQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              className="text-left px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-brand-50 text-slate-700 hover:text-brand-700 text-xs transition-colors border border-slate-200/60"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Box */}
      <div className="space-y-3.5 max-h-[360px] overflow-y-auto p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 mb-4 text-xs sm:text-sm">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex items-start gap-2.5 ${
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.role === 'assistant' && (
              <div className="w-7 h-7 rounded-lg bg-brand-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`p-3.5 rounded-2xl max-w-[85%] leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-brand-600 text-white rounded-tr-sm shadow-sm'
                  : 'bg-white text-slate-800 border border-slate-200 rounded-tl-sm shadow-sm'
              }`}
            >
              <div className="whitespace-pre-line">
                {msg.content}
              </div>

              <div
                className={`text-[10px] mt-2 font-medium ${
                  msg.role === 'user' ? 'text-brand-200 text-right' : 'text-slate-400'
                }`}
              >
                {msg.timestamp}
              </div>
            </div>

            {msg.role === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-slate-800 text-white flex items-center justify-center shrink-0 mt-0.5">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-400 italic p-2">
            <Bot className="w-4 h-4 text-brand-600 animate-spin" />
            <span>Consulting fact-check evidence database...</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend(inputQuery);
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder="Ask a question about this result..."
          className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 transition-all"
        />

        <button
          type="submit"
          disabled={!inputQuery.trim() || isTyping}
          className="inline-flex items-center justify-center p-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 disabled:bg-slate-200 text-white disabled:text-slate-400 transition-all shadow-sm"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
