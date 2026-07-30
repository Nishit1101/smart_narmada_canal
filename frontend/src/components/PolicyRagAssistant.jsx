import React, { useState } from 'react';
import { Bot, Send, Sparkles, BookOpen, ExternalLink, Cpu } from 'lucide-react';

export default function PolicyRagAssistant({ onAskQuestion, loading }) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello! I am your SSNNL Agentic RAG Policy Assistant, powered by IBM watsonx.ai & Granite 4-h Small LLM. Ask me anything regarding Narmada Water Dispute Tribunal (NWDT) awards, crop water rights, or tail-end equity laws.",
      sources: []
    }
  ]);

  const sampleQuestions = [
    "What are the guaranteed equity rights for tail-end farmers under NWDT award?",
    "What is the safe operating flow velocity for Narmada Main Canal?",
    "How does Warabandi rotational water supply resolve tail-end deficits?",
    "What are the crop water requirements for Rabi Wheat in Gujarat?"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim() || loading) return;

    const userText = query;
    setQuery('');
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);

    try {
      const result = await onAskQuestion(userText);
      setMessages(prev => [...prev, {
        sender: 'bot',
        text: result.answer || "No response received.",
        sources: result.sources || []
      }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        sender: 'bot',
        text: "Error querying IBM watsonx RAG service.",
        sources: []
      }]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-4 rounded-xl bg-slate-900/90 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded bg-cyan-500/20 text-cyan-400">
              <Bot className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-bold text-white">Watsonx RAG Policy Assistant</h2>
            <span className="px-2 py-0.5 text-[10px] bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 rounded font-semibold">
              IBM Granite 4-h Small + Vector Index
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Retrieval-Augmented Generation pipeline searching official SSNNL policy docs, tribunal awards, and agronomy rules.
          </p>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="glass-card rounded-xl border border-slate-700/60 flex flex-col h-[520px]">
        {/* Messages Scroll Area */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.sender === 'bot' && (
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0 border border-cyan-500/30">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-2xl p-4 rounded-xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-emerald-600 text-white font-medium shadow-md'
                    : 'bg-slate-900/90 text-slate-200 border border-slate-800'
                }`}
              >
                <div className="whitespace-pre-wrap font-sans">{msg.text}</div>

                {/* Sources Citation */}
                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-slate-800 space-y-1">
                    <div className="text-[10px] text-cyan-400 font-bold uppercase flex items-center gap-1">
                      <BookOpen className="w-3 h-3" /> Retrieved Document Citations:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {msg.sources.map((src, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 bg-slate-950 text-slate-300 rounded border border-slate-800 flex items-center gap-1">
                          <ExternalLink className="w-2.5 h-2.5 text-cyan-400" /> {src.title}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-4 rounded-xl bg-slate-900 text-slate-400 text-xs italic">
                Retrieving policy vector index & querying IBM Granite 4-h Small LLM...
              </div>
            </div>
          )}
        </div>

        {/* Sample Prompt Chips */}
        <div className="p-3 bg-slate-950/60 border-t border-slate-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-[10px] text-slate-400 font-bold uppercase shrink-0">Sample Prompts:</span>
          {sampleQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => setQuery(q)}
              className="text-[11px] px-3 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-full border border-slate-700 whitespace-nowrap transition-all"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="p-4 bg-slate-900 border-t border-slate-800 flex items-center gap-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about Narmada canal equity laws, tribunal rules, or water rights..."
            className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:border-cyan-500 outline-none"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="px-5 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs transition-all shadow-md flex items-center gap-2 disabled:opacity-50"
          >
            <Send className="w-4 h-4" /> Ask RAG
          </button>
        </form>
      </div>
    </div>
  );
}
