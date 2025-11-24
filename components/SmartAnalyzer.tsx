import React, { useState } from 'react';
import { Sparkles, ArrowRight, Video, BarChart2, MessageSquare, Loader2, BrainCircuit } from 'lucide-react';
import { analyzeTranscriptWithGemini } from '../services/geminiService';
import { AnalysisResult } from '../types';
import { MOCK_TRANSCRIPT_PLACEHOLDER } from '../constants';

const SmartAnalyzer: React.FC = () => {
  const [transcript, setTranscript] = useState(MOCK_TRANSCRIPT_PLACEHOLDER);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setResult(null);
    const data = await analyzeTranscriptWithGemini(transcript);
    setResult(data);
    setIsAnalyzing(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-140px)]">
      {/* Left Input Column */}
      <div className="glass-panel rounded-xl flex flex-col overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/5 bg-black/20">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BrainCircuit className="text-fuchsia-500" size={20} /> Neural Analyzer
          </h2>
          <p className="text-zinc-400 text-xs mt-2 leading-relaxed">
            Input script for structural analysis. Gemini will determine optimal pacing and asset placement.
          </p>
        </div>
        
        <div className="flex-1 p-0">
          <textarea
            className="w-full h-full bg-transparent text-zinc-300 p-6 focus:ring-0 outline-none resize-none font-mono text-sm leading-relaxed placeholder:text-zinc-700"
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Paste transcript here..."
            spellCheck={false}
          ></textarea>
        </div>

        <div className="p-6 border-t border-white/5 bg-black/20">
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !transcript}
            className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 ${
              isAnalyzing 
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                : 'bg-white text-black hover:bg-zinc-200 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]'
            }`}
          >
            {isAnalyzing ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
            {isAnalyzing ? 'Processing Logic...' : 'Run Analysis'}
          </button>
        </div>
      </div>

      {/* Right Results Column */}
      <div className="lg:col-span-2 overflow-y-auto pr-2 custom-scrollbar">
        {!result && !isAnalyzing && (
          <div className="h-full flex flex-col items-center justify-center text-zinc-600 p-12 border-2 border-dashed border-zinc-800 rounded-xl bg-black/20">
             <div className="w-16 h-16 rounded-full bg-zinc-900 flex items-center justify-center mb-6">
                <ArrowRight size={24} className="opacity-50" />
             </div>
             <p className="text-sm font-mono uppercase tracking-widest">Waiting for Input</p>
          </div>
        )}

        {isAnalyzing && (
          <div className="h-full flex flex-col items-center justify-center text-zinc-400 p-12">
            <div className="relative">
                <div className="absolute inset-0 bg-fuchsia-500 blur-xl opacity-20 animate-pulse"></div>
                <Loader2 size={48} className="animate-spin mb-8 text-fuchsia-500 relative z-10" />
            </div>
            <p className="text-lg font-bold text-white tracking-tight">Analyzing Structure</p>
            <p className="text-xs font-mono text-zinc-500 mt-2 uppercase tracking-widest">Extracting semantic keypoints</p>
          </div>
        )}

        {result && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Recommendation Card */}
            <div className="glass-panel rounded-xl p-8 relative overflow-hidden group">
               <div className="absolute -right-10 -top-10 text-white/[0.02] group-hover:text-white/[0.04] transition-colors duration-500">
                 <Video size={200} />
               </div>
               <h3 className="text-fuchsia-400 text-[10px] font-bold uppercase tracking-widest mb-3 border-l-2 border-fuchsia-500 pl-3">Recommended Style</h3>
               <div className="text-4xl font-bold text-white mb-4 tracking-tight">{result.styleRecommendation}</div>
               <p className="text-zinc-400 max-w-2xl leading-relaxed text-sm relative z-10">
                 {result.reasoning}
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Key Phrases */}
              <div className="glass-panel rounded-xl p-6">
                <h3 className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                  <MessageSquare size={14} className="text-blue-400" /> Overlay Candidates
                </h3>
                <ul className="space-y-3">
                  {result.keyPhrases.map((phrase, idx) => (
                    <li key={idx} className="flex items-start gap-3 group">
                      <span className="font-mono text-[10px] text-zinc-600 pt-1 group-hover:text-blue-400 transition-colors">0{idx + 1}</span>
                      <span className="text-zinc-300 text-sm group-hover:text-white transition-colors">{phrase}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Statistics */}
              <div className="glass-panel rounded-xl p-6">
                <h3 className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                  <BarChart2 size={14} className="text-emerald-400" /> Data Extraction
                </h3>
                <div className="space-y-3">
                  {result.statistics.map((stat, idx) => (
                    <div key={idx} className="bg-white/[0.02] p-4 rounded-lg border border-white/5 hover:bg-white/[0.05] transition-colors">
                      <div className="text-white font-bold text-xl mb-1">{stat.value}</div>
                      <div className="text-zinc-500 text-xs font-mono">{stat.context}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* B-Roll Suggestions */}
            <div className="glass-panel rounded-xl p-6">
                <h3 className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Video size={14} className="text-orange-400" /> Visual Context
                </h3>
                <div className="grid gap-3">
                  {result.bRollSuggestions.map((broll, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-black/40 rounded-lg border border-white/5 hover:border-white/10 transition-all group">
                      <div className="font-mono text-[10px] text-orange-400 bg-orange-900/20 px-2 py-1 rounded border border-orange-500/20">{broll.timestamp}</div>
                      <div className="flex-1">
                        <div className="text-zinc-200 font-bold text-sm mb-0.5 group-hover:text-white">{broll.keyword}</div>
                        <div className="text-zinc-500 text-xs">{broll.description}</div>
                      </div>
                      <button className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 hover:text-white transition-colors">
                        Source
                      </button>
                    </div>
                  ))}
                </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SmartAnalyzer;