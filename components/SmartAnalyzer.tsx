import React, { useState } from 'react';
import { Sparkles, ArrowRight, Video, BarChart2, MessageSquare, Loader2 } from 'lucide-react';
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
      <div className="lg:col-span-1 bg-slate-800 rounded-xl border border-slate-700 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="text-purple-400" size={20} /> Smart Analyzer
          </h2>
          <p className="text-slate-400 text-sm mt-2">
            Paste your script or transcript. Gemini will identify the best editing style, assets, and overlay points.
          </p>
        </div>
        
        <div className="flex-1 p-4">
          <textarea
            className="w-full h-full bg-slate-900 text-slate-200 p-4 rounded-lg border border-slate-700 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none resize-none font-mono text-sm leading-relaxed"
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Paste transcript here..."
          ></textarea>
        </div>

        <div className="p-4 bg-slate-800 border-t border-slate-700">
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing || !transcript}
            className={`w-full py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
              isAnalyzing 
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-900/20'
            }`}
          >
            {isAnalyzing ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
            {isAnalyzing ? 'Gemini is thinking...' : 'Generate Analysis'}
          </button>
        </div>
      </div>

      {/* Right Results Column */}
      <div className="lg:col-span-2 overflow-y-auto pr-2">
        {!result && !isAnalyzing && (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 p-12 border-2 border-dashed border-slate-700 rounded-xl">
             <ArrowRight size={48} className="mb-4 opacity-50" />
             <p className="text-lg">Run analysis to see AI insights</p>
          </div>
        )}

        {isAnalyzing && (
          <div className="h-full flex flex-col items-center justify-center text-slate-400 p-12">
            <Loader2 size={48} className="animate-spin mb-6 text-purple-500" />
            <p className="text-lg animate-pulse">Analyzing content structure...</p>
            <p className="text-sm mt-2">Extracting key phrases and context</p>
          </div>
        )}

        {result && (
          <div className="space-y-6">
            {/* Recommendation Card */}
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <Video size={120} />
               </div>
               <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Recommended Style</h3>
               <div className="text-3xl font-bold text-white mb-2">{result.styleRecommendation}</div>
               <p className="text-slate-300 max-w-xl leading-relaxed">
                 {result.reasoning}
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Key Phrases */}
              <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                  <MessageSquare size={16} /> Text Overlays
                </h3>
                <ul className="space-y-3">
                  {result.keyPhrases.map((phrase, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="bg-purple-500/10 text-purple-400 text-xs font-bold px-2 py-1 rounded border border-purple-500/20">{idx + 1}</span>
                      <span className="text-slate-200">{phrase}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Statistics */}
              <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                  <BarChart2 size={16} /> Data & Stats
                </h3>
                <ul className="space-y-3">
                  {result.statistics.map((stat, idx) => (
                    <li key={idx} className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                      <div className="text-emerald-400 font-bold text-lg">{stat.value}</div>
                      <div className="text-slate-400 text-xs">{stat.context}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* B-Roll Suggestions */}
            <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Video size={16} /> Suggested B-Roll
                </h3>
                <div className="grid gap-4">
                  {result.bRollSuggestions.map((broll, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-slate-900/30 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors">
                      <div className="font-mono text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">{broll.timestamp}</div>
                      <div className="flex-1">
                        <div className="text-white font-medium mb-1">{broll.keyword}</div>
                        <div className="text-slate-400 text-sm">{broll.description}</div>
                      </div>
                      <button className="text-xs bg-slate-700 hover:bg-slate-600 text-white px-3 py-1 rounded transition-colors">
                        Search Pexels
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
