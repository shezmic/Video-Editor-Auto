import React, { useState, useRef, useEffect } from 'react';
import { Upload, Sliders, Play, FileCode, CheckCircle, Video, FileAudio, Scissors, Sparkles, AlertCircle } from 'lucide-react';
import { EditStyle, TimelineSegment } from '../types';
import { STYLE_DEFINITIONS } from '../constants';
import TimelineViz from './TimelineViz';

const ProjectBuilder: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [selectedStyle, setSelectedStyle] = useState<EditStyle>(EditStyle.TESS);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [segments, setSegments] = useState<TimelineSegment[]>([]);
  const timerRef = useRef<number | null>(null);

  // Upload state
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Config State
  const [silenceThreshold, setSilenceThreshold] = useState(-40);
  const [minSilenceDuration, setMinSilenceDuration] = useState(0.5);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const handleUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);

    if (timerRef.current) window.clearInterval(timerRef.current);

    timerRef.current = window.setInterval(() => {
      setUploadProgress(prev => {
        const nextProgress = prev + (Math.random() * 5 + 2); // Random increment
        if (nextProgress >= 100) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          setIsUploading(false);
          setStep(2);
          return 100;
        }
        return nextProgress;
      });
    }, 150);
  };

  const generateMockSegments = (style: EditStyle): TimelineSegment[] => {
    const segs: TimelineSegment[] = [];
    const duration = 120; // 2 minutes mock
    let currentTime = 0;
    
    // Config based on style
    const cutFreq = style === EditStyle.TORSTEN ? 6 : 15;
    const bRollFreq = style === EditStyle.TORSTEN ? 0.1 : 0.4;
    const graphicFreq = style === EditStyle.TORSTEN ? 15 : 30;

    // Generate main video track (Track 1)
    while (currentTime < duration) {
      const segLen = Math.random() * 5 + cutFreq; // Random length based on style
      segs.push({
        id: `v_${currentTime}`,
        type: 'video',
        start: currentTime,
        duration: segLen,
        track: 1,
        description: 'A-Roll Segment'
      });
      currentTime += segLen;
    }

    // Generate B-Roll (Track 2)
    currentTime = 10;
    while (currentTime < duration) {
       if (Math.random() < bRollFreq * 2) {
         const dur = Math.random() * 3 + 2;
         segs.push({
           id: `b_${currentTime}`,
           type: 'b_roll',
           start: currentTime,
           duration: dur,
           track: 2,
           description: 'AI Selected B-Roll'
         });
       }
       currentTime += 20;
    }

    // Generate Graphics (Track 3)
    currentTime = 5;
    while (currentTime < duration) {
      const dur = 4;
      segs.push({
        id: `g_${currentTime}`,
        type: 'graphic',
        start: currentTime,
        duration: dur,
        track: 3,
        description: style === EditStyle.TORSTEN ? 'Kinetic Typography' : 'Lower Third'
      });
      currentTime += graphicFreq + (Math.random() * 10);
    }

    return segs;
  };

  const startProcessing = () => {
    setIsProcessing(true);
    setProgress(0);
    
    if (timerRef.current) window.clearInterval(timerRef.current);

    timerRef.current = window.setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          if (timerRef.current) window.clearInterval(timerRef.current);
          setIsProcessing(false);
          setSegments(generateMockSegments(selectedStyle));
          setStep(3);
          return 100;
        }
        return prev + 2; // finish in ~2.5s
      });
    }, 50);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Step Indicator */}
      <div className="flex items-center justify-between mb-12 relative px-12">
        <div className="absolute left-0 top-1/2 w-full h-0.5 bg-zinc-800 -z-10"></div>
        {[
          { num: 1, label: 'Upload Source' }, 
          { num: 2, label: 'Configure Logic' }, 
          { num: 3, label: 'Review & Export' }
        ].map((s) => (
           <div key={s.num} className="flex flex-col items-center gap-3 bg-[#09090b] px-4 py-2 rounded-xl border border-transparent">
             <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold border-2 transition-all duration-300 shadow-xl
               ${step >= s.num 
                 ? 'border-violet-500 bg-violet-500/10 text-violet-400 shadow-violet-500/20' 
                 : 'border-zinc-800 bg-zinc-900 text-zinc-600'}`}>
               {step > s.num ? <CheckCircle size={24} /> : s.num}
             </div>
             <span className={`text-xs font-bold uppercase tracking-widest ${step >= s.num ? 'text-violet-400' : 'text-zinc-600'}`}>
               {s.label}
             </span>
           </div>
        ))}
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden min-h-[600px] shadow-2xl relative">
        {step === 1 && (
          <div className="p-16 flex flex-col items-center justify-center h-full text-center">
             <div className="w-32 h-32 bg-zinc-900/50 rounded-full flex items-center justify-center mb-8 text-violet-400 border border-violet-500/20 shadow-[0_0_40px_rgba(139,92,246,0.1)] relative group">
               <div className="absolute inset-0 rounded-full bg-violet-500/10 animate-pulse group-hover:bg-violet-500/20 transition-all"></div>
               <Upload size={56} className="relative z-10" />
             </div>
             <h2 className="text-3xl font-bold text-white mb-3">Upload Source Material</h2>
             
             {!isUploading ? (
               <>
                 <p className="text-zinc-400 mb-10 max-w-lg leading-relaxed">
                   Drop your RAW footage here. Supports multi-cam sequences. <br/>
                   <span className="text-zinc-500 text-sm">Recommended: 1080p/4K MP4, MOV, ProRes.</span>
                 </p>
                 <button 
                   onClick={handleUpload}
                   className="px-10 py-4 bg-white text-black hover:bg-zinc-200 rounded-xl font-bold transition-all transform hover:scale-105 flex items-center gap-3 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                 >
                   Select Footage <FileAudio size={20} />
                 </button>
               </>
             ) : (
               <div className="w-full max-w-md mt-6">
                 <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-zinc-400 mb-3">
                    <span>Uploading Securely</span>
                    <span>{Math.min(100, Math.round(uploadProgress))}%</span>
                 </div>
                 <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-[0_0_15px_rgba(139,92,246,0.5)] transition-all duration-200 ease-out"
                      style={{ width: `${Math.min(100, uploadProgress)}%` }}
                    ></div>
                 </div>
                 <p className="text-zinc-500 text-xs mt-4 animate-pulse flex items-center justify-center gap-2">
                   <AlertCircle size={12} /> Encrypting chunks...
                 </p>
               </div>
             )}
          </div>
        )}

        {step === 2 && !isProcessing && (
          <div className="p-10">
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <Sliders className="text-violet-400" /> Pipeline Configuration
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
              {/* Style Selection */}
              <div className="space-y-6">
                <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Editing Model</label>
                <div className="grid gap-4">
                  {(Object.keys(STYLE_DEFINITIONS) as EditStyle[]).map((styleKey) => (
                    <button
                      key={styleKey}
                      onClick={() => {
                        setSelectedStyle(styleKey);
                        setSilenceThreshold(STYLE_DEFINITIONS[styleKey].cutThreshold);
                      }}
                      className={`text-left p-5 rounded-xl border transition-all duration-200 group relative overflow-hidden ${
                        selectedStyle === styleKey 
                        ? 'border-violet-500 bg-violet-500/5' 
                        : 'border-zinc-800 hover:border-zinc-700 bg-zinc-900/50'
                      }`}
                    >
                      {selectedStyle === styleKey && <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-transparent" />}
                      <div className="flex justify-between items-center mb-2 relative z-10">
                        <span className={`font-bold text-lg ${selectedStyle === styleKey ? 'text-white' : 'text-zinc-300'}`}>
                          {STYLE_DEFINITIONS[styleKey].name}
                        </span>
                        {selectedStyle === styleKey && <CheckCircle size={20} className="text-violet-400"/>}
                      </div>
                      <p className="text-sm text-zinc-400 leading-relaxed relative z-10">{STYLE_DEFINITIONS[styleKey].description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Advanced Settings */}
              <div className="space-y-6 bg-black/20 p-8 rounded-xl border border-white/5 backdrop-blur-sm">
                 <h3 className="text-white font-semibold flex items-center gap-2 mb-4">
                   <Scissors size={18} className="text-emerald-400" /> Threshold Parameters
                 </h3>
                 
                 <div className="space-y-6">
                   <div>
                     <div className="flex justify-between text-sm mb-3">
                       <span className="text-zinc-400">Silence Floor (dB)</span>
                       <span className="text-violet-400 font-mono font-bold">{silenceThreshold}dB</span>
                     </div>
                     <input 
                      type="range" min="-60" max="-10" step="1" 
                      value={silenceThreshold}
                      onChange={(e) => setSilenceThreshold(parseInt(e.target.value))}
                      className="w-full accent-violet-500 bg-zinc-800 h-1.5 rounded-lg appearance-none cursor-pointer hover:bg-zinc-700 transition-colors"
                     />
                     <p className="text-[10px] text-zinc-500 mt-2 uppercase tracking-wide">Lower values preserve more room tone.</p>
                   </div>

                   <div>
                     <div className="flex justify-between text-sm mb-3">
                       <span className="text-zinc-400">Min. Cut Duration (s)</span>
                       <span className="text-violet-400 font-mono font-bold">{minSilenceDuration}s</span>
                     </div>
                     <input 
                      type="range" min="0.1" max="2.0" step="0.1" 
                      value={minSilenceDuration}
                      onChange={(e) => setMinSilenceDuration(parseFloat(e.target.value))}
                      className="w-full accent-violet-500 bg-zinc-800 h-1.5 rounded-lg appearance-none cursor-pointer hover:bg-zinc-700 transition-colors"
                     />
                   </div>
                 </div>
              </div>
            </div>

            <div className="flex justify-end pt-6 border-t border-white/5">
               <button 
                 onClick={startProcessing}
                 className="px-8 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl font-bold shadow-lg shadow-violet-900/20 flex items-center gap-3 transition-all transform hover:scale-[1.02]"
               >
                 <Sparkles size={20} className="animate-pulse" /> Initialize Automation
               </button>
            </div>
          </div>
        )}

        {isProcessing && (
           <div className="p-16 flex flex-col items-center justify-center h-full relative overflow-hidden">
             {/* Background glow effects */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-600/20 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
             
             <div className="w-full max-w-lg space-y-6 relative z-10">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-zinc-400">
                  <span>Running Inference</span>
                  <span className="text-white">{progress}%</span>
                </div>
                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500 shadow-[0_0_20px_rgba(168,85,247,0.6)] transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="text-center font-mono text-sm text-zinc-400 mt-8 space-y-2">
                   <div className="text-violet-300">
                     {progress < 20 && "> Extracting waveform data..."}
                     {progress >= 20 && progress < 40 && "> Whisper: Generating transcripts..."}
                     {progress >= 40 && progress < 60 && "> Analysis: Detecting silences..."}
                     {progress >= 60 && progress < 80 && "> CLIP: Matching semantic B-Roll..."}
                     {progress >= 80 && "> Finalizing XML sequence..."}
                   </div>
                </div>
             </div>
           </div>
        )}

        {step === 3 && (
          <div className="p-10">
             <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center border border-emerald-500/20">
                    <FileCode className="text-emerald-400" size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">Generation Complete</h2>
                    <p className="text-emerald-400 text-sm font-medium">Pipeline finished successfully</p>
                  </div>
                </div>
                <div className="flex gap-4">
                   <button className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm font-medium transition-colors border border-white/5">View Logs</button>
                   <button className="px-6 py-2.5 bg-white text-black hover:bg-zinc-200 rounded-lg text-sm font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-colors">
                     Download XML <FileCode size={16} />
                   </button>
                </div>
             </div>

             <div className="mb-8 p-1 bg-zinc-900/50 rounded-2xl border border-white/5">
               <TimelineViz segments={segments} duration={120} />
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-panel p-5 rounded-xl border border-white/5">
                   <h4 className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-4">Edit Metrics</h4>
                   <ul className="space-y-3 text-sm">
                     <li className="flex justify-between items-center"><span className="text-zinc-400">Jump Cuts</span> <span className="text-white font-mono bg-white/5 px-2 py-0.5 rounded">42</span></li>
                     <li className="flex justify-between items-center"><span className="text-zinc-400">Time Saved</span> <span className="text-white font-mono bg-white/5 px-2 py-0.5 rounded">18.4s</span></li>
                     <li className="flex justify-between items-center"><span className="text-zinc-400">Assets</span> <span className="text-white font-mono bg-white/5 px-2 py-0.5 rounded">8</span></li>
                   </ul>
                </div>
                <div className="glass-panel p-5 rounded-xl border border-white/5 md:col-span-2">
                   <h4 className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-4">Integration Guide</h4>
                   <div className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 text-sm font-bold shrink-0">1</div>
                      <p className="text-sm text-zinc-300 mt-1.5">Import generated XML into Premiere Pro.</p>
                   </div>
                   <div className="w-0.5 h-6 bg-zinc-800 ml-4 my-1"></div>
                   <div className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 text-sm font-bold shrink-0">2</div>
                      <p className="text-sm text-zinc-300 mt-1.5">Link original media files when prompted.</p>
                   </div>
                   <div className="w-0.5 h-6 bg-zinc-800 ml-4 my-1"></div>
                   <div className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400 text-sm font-bold shrink-0">3</div>
                      <p className="text-sm text-zinc-300 mt-1.5">Check "Review" markers for AI suggestions.</p>
                   </div>
                </div>
             </div>
             
             <div className="mt-8 pt-6 border-t border-white/5 flex justify-center">
                <button onClick={() => { setStep(1); setIsProcessing(false); }} className="text-zinc-500 hover:text-white transition-colors text-xs uppercase tracking-widest font-bold">
                  Start New Sequence
                </button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectBuilder;