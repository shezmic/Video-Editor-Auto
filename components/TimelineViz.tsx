import React from 'react';
import { TimelineSegment } from '../types';

interface TimelineVizProps {
  segments: TimelineSegment[];
  duration: number; // Total duration in seconds
}

const TimelineViz: React.FC<TimelineVizProps> = ({ segments, duration }) => {
  // Scale: 1 second = 10 pixels
  const pxPerSec = 10;
  const totalWidth = duration * pxPerSec;

  const tracks = [
    { id: 3, name: 'Graphics (V2)', color: 'bg-purple-500', height: 'h-8' },
    { id: 2, name: 'B-Roll (V1)', color: 'bg-emerald-500', height: 'h-12' },
    { id: 1, name: 'Main Video (V0)', color: 'bg-blue-600', height: 'h-16' },
  ];

  return (
    <div className="w-full overflow-hidden bg-slate-900 rounded-lg border border-slate-700">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <span className="text-xs font-mono text-slate-400">00:00:00:00</span>
        <span className="text-xs font-semibold text-slate-300">XML Timeline Preview</span>
        <span className="text-xs font-mono text-slate-400">
          {new Date(duration * 1000).toISOString().substr(11, 8)}:00
        </span>
      </div>
      
      <div className="overflow-x-auto timeline-scroll relative p-4" style={{ minHeight: '200px' }}>
        <div style={{ width: `${totalWidth}px` }} className="relative">
          
          {/* Time markers every 30 seconds */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
             {Array.from({ length: Math.ceil(duration / 10) }).map((_, i) => (
               <div 
                key={i} 
                className="absolute h-full border-l border-slate-800 text-[10px] text-slate-600 pl-1 pt-1"
                style={{ left: `${i * 10 * pxPerSec}px` }}
               >
                 {i * 10}s
               </div>
             ))}
          </div>

          <div className="space-y-4 pt-6">
            {tracks.map(track => (
              <div key={track.id} className="relative w-full">
                {/* Track Label */}
                <div className="absolute -left-3 -top-5 text-[10px] uppercase text-slate-500 font-bold tracking-wider">
                  {track.name}
                </div>
                
                {/* Track Background */}
                <div className={`w-full ${track.height} bg-slate-800/50 rounded flex items-center relative`}>
                   {segments.filter(s => s.track === track.id).map(segment => (
                     <div
                        key={segment.id}
                        className={`absolute top-1 bottom-1 rounded shadow-sm border border-white/10 group cursor-pointer hover:brightness-110 transition-all ${track.color}`}
                        style={{
                          left: `${segment.start * pxPerSec}px`,
                          width: `${Math.max(2, segment.duration * pxPerSec)}px`
                        }}
                        title={`${segment.type}: ${segment.description || ''}`}
                     >
                        <div className="hidden group-hover:block absolute -top-8 left-0 z-10 bg-black text-white text-xs p-1 rounded whitespace-nowrap">
                          {segment.description || segment.type} ({segment.duration.toFixed(1)}s)
                        </div>
                     </div>
                   ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="px-4 py-3 bg-slate-800 border-t border-slate-700 flex justify-between items-center">
        <div className="flex gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-blue-600 rounded"></div> Main Video</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-500 rounded"></div> B-Roll</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-purple-500 rounded"></div> Graphics/MOGRTs</div>
        </div>
        <button className="text-xs text-blue-400 hover:text-blue-300 font-medium">Export XML</button>
      </div>
    </div>
  );
};

export default TimelineViz;
