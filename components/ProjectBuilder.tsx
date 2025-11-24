import React, { useState, useRef, useEffect } from 'react';
import { Upload, Sliders, Play, FileCode, CheckCircle, Video, FileAudio, Scissors } from 'lucide-react';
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
        description: 'Talking Head'
      });
      
      // Simulate jump cut (gap handled by next start time matching end time, 
      // but in reality we skip source time. Here we just show continuous blocks for simplicity)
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
           description: 'Contextual B-Roll (AI Selected)'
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
        description: style === EditStyle.TORSTEN ? 'Kinetic Text' : 'Lower Third'
      });
      currentTime += graphicFreq + (Math.random() * 10);
    }

    return segs;
  };

  const startProcessing = () => {
    setIsProcessing(true);
    setProgress(0);
    
    // Clear any existing timer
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
    <div className="max-w-4xl mx-auto">
      {/* Step Indicator */}
      <div className="flex items-center justify-between mb-8 relative">
        <div className="absolute left-0 top-1/2 w-full h-1 bg-slate-800 -z-10"></div>
        {[
          { num: 1, label: 'Upload' }, 
          { num: 2, label: 'Configure' }, 
          { num: 3, label: 'Export' }
        ].map((s) => (
           <div key={s.num} className={`flex flex-col items-center gap-2 ${step >= s.num ? 'text-blue-400' : 'text-slate-500'}`}>
             <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 bg-slate-900 
               ${step >= s.num ? 'border-blue-500 text-blue-500' : 'border-slate-700 text-slate-700'}`}>
               {step > s.num ? <CheckCircle size={20} /> : s.num}
             </div>
             <span className="text-sm font-medium">{s.label}</span>
           </div>
        ))}
      </div>

      <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-xl overflow-hidden min-h-[500px]">
        {step === 1 && (
          <div className="p-12 flex flex-col items-center justify-center h-full text-center">
             <div className="w-24 h-24 bg-slate-700/50 rounded-full flex items-center justify-center mb-6 text-blue-400">
               <Upload size={48} />
             </div>
             <h2 className="text-2xl font-bold text-white mb-2">Upload Raw Footage</h2>
             
             {!isUploading ? (
               <>
                 <p className="text-slate-400 mb-8 max-w-md">
                   Drag and drop your MP4 files here. We recommend 1080p footage for optimal processing speed.
                 </p>
                 <button 
                   onClick={handleUpload}
                   className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
                 >
                   Select Files <FileAudio size={18} />
                 </button>
                 <div className="mt-8 text-xs text-slate-500">
                   Supported formats: MP4, MOV, MKV (Max 2GB)
                 </div>
               </>
             ) : (
               <div className="w-full max-w-md mt-6">
                 <div className="flex justify-between text-sm font-medium text-slate-300 mb-2">
                    <span>Uploading...</span>
                    <span>{Math.min(100, Math.round(uploadProgress))}%</span>
                 </div>
                 <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-200 ease-out"
                      style={{ width: `${Math.min(100, uploadProgress)}%` }}
                    ></div>
                 </div>
                 <p className="text-slate-500 text-sm mt-4 animate-pulse">
                   Transferring files securely...
                 </p>
               </div>
             )}
          </div>
        )}

        {step === 2 && !isProcessing && (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Sliders className="text-blue-400" /> Configuration
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Style Selection */}
              <div className="space-y-4">
                <label className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Editing Style</label>
                <div className="grid gap-4">
                  {(Object.keys(STYLE_DEFINITIONS) as EditStyle[]).map((styleKey) => (
                    <button
                      key={styleKey}
                      onClick={() => {
                        setSelectedStyle(styleKey);
                        // Update defaults based on style
                        setSilenceThreshold(STYLE_DEFINITIONS[styleKey].cutThreshold);
                      }}
                      className={`text-left p-4 rounded-lg border-2 transition-all ${
                        selectedStyle === styleKey 
                        ? 'border-blue-500 bg-blue-500/10' 
                        : 'border-slate-700 hover:border-slate-600 bg-slate-700/30'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-bold text-white">{STYLE_DEFINITIONS[styleKey].name}</span>
                        {selectedStyle === styleKey && <CheckCircle size={16} className="text-blue-400"/>}
                      </div>
                      <p className="text-sm text-slate-400">{STYLE_DEFINITIONS[styleKey].description}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Advanced Settings */}
              <div className="space-y-6 bg-slate-900/50 p-6 rounded-lg border border-slate-700">
                 <h3 className="text-white font-semibold flex items-center gap-2">
                   <Scissors size={18} /> Cut Parameters
                 </h3>
                 
                 <div>
                   <div className="flex justify-between text-sm mb-2">
                     <span className="text-slate-400">Silence Threshold</span>
                     <span className="text-blue-400 font-mono">{silenceThreshold}dB</span>
                   </div>
                   <input 
                    type="range" min="-60" max="-10" step="1" 
                    value={silenceThreshold}
                    onChange={(e) => setSilenceThreshold(parseInt(e.target.value))}
                    className="w-full accent-blue-500 bg-slate-700 h-2 rounded-lg appearance-none cursor-pointer"
                   />
                   <p className="text-xs text-slate-500 mt-1">Lower values remove less silence (safer).</p>
                 </div>

                 <div>
                   <div className="flex justify-between text-sm mb-2">
                     <span className="text-slate-400">Min Silence Duration</span>
                     <span className="text-blue-400 font-mono">{minSilenceDuration}s</span>
                   </div>
                   <input 
                    type="range" min="0.1" max="2.0" step="0.1" 
                    value={minSilenceDuration}
                    onChange={(e) => setMinSilenceDuration(parseFloat(e.target.value))}
                    className="w-full accent-blue-500 bg-slate-700 h-2 rounded-lg appearance-none cursor-pointer"
                   />
                 </div>
              </div>
            </div>

            <div className="flex justify-end">
               <button 
                 onClick={startProcessing}
                 className="px-8 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold shadow-lg shadow-emerald-900/20 flex items-center gap-2"
               >
                 Run Automation <Play size={18} fill="currentColor" />
               </button>
            </div>
          </div>
        )}

        {isProcessing && (
           <div className="p-12 flex flex-col items-center justify-center h-full">
             <div className="w-full max-w-md space-y-4">
                <div className="flex justify-between text-sm font-medium text-slate-300">
                  <span>Processing Pipeline</span>
                  <span>{progress}%</span>
                </div>
                <div className="h-4 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="text-center text-slate-500 text-sm mt-4 font-mono">
                  {progress < 20 && "Extracting audio..."}
                  {progress >= 20 && progress < 40 && "Running Whisper transcription..."}
                  {progress >= 40 && progress < 60 && "Detecting silence & cut points..."}
                  {progress >= 60 && progress < 80 && "Selecting B-Roll with CLIP..."}
                  {progress >= 80 && "Generating Premiere XML..."}
                </div>
             </div>
           </div>
        )}

        {step === 3 && (
          <div className="p-8">
             <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                  <FileCode className="text-emerald-400" /> Ready for Export
                </h2>
                <div className="flex gap-3">
                   <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded text-sm font-medium">Download Logs</button>
                   <button className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded text-sm font-bold flex items-center gap-2">
                     Download XML <FileCode size={16} />
                   </button>
                </div>
             </div>

             <div className="mb-6">
               <TimelineViz segments={segments} duration={120} />
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-slate-900 p-4 rounded-lg border border-slate-700">
                   <h4 className="text-slate-400 text-xs font-bold uppercase mb-2">Automated Actions</h4>
                   <ul className="space-y-2 text-sm text-slate-300">
                     <li className="flex justify-between"><span>Jump Cuts:</span> <span className="text-white font-mono">42</span></li>
                     <li className="flex justify-between"><span>Silences Removed:</span> <span className="text-white font-mono">18.4s</span></li>
                     <li className="flex justify-between"><span>B-Roll Clips:</span> <span className="text-white font-mono">8</span></li>
                   </ul>
                </div>
                <div className="bg-slate-900 p-4 rounded-lg border border-slate-700 md:col-span-2">
                   <h4 className="text-slate-400 text-xs font-bold uppercase mb-2">Next Steps</h4>
                   <ol className="list-decimal list-inside space-y-2 text-sm text-slate-300">
                     <li>Open Adobe Premiere Pro.</li>
                     <li>Go to <strong>File &gt; Import</strong> and select the downloaded XML.</li>
                     <li>Relink raw footage if prompted.</li>
                     <li>Review "Review Markers" in timeline for B-Roll verification.</li>
                   </ol>
                </div>
             </div>
             
             <div className="mt-8 pt-6 border-t border-slate-700 flex justify-center">
                <button onClick={() => { setStep(1); setIsProcessing(false); }} className="text-slate-400 hover:text-white transition-colors text-sm">
                  Start New Project
                </button>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectBuilder;