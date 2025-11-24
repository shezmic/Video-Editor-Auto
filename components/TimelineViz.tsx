import React, { useState, useRef, MouseEvent } from 'react';
import { TimelineSegment } from '../types';
import { ZoomIn, ZoomOut, Download } from 'lucide-react';

interface TimelineVizProps {
  segments: TimelineSegment[];
  duration: number; // Total duration in seconds
}

const TimelineViz: React.FC<TimelineVizProps> = ({ segments, duration }) => {
  const [scale, setScale] = useState(10); // pixels per second
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);

  const totalWidth = duration * scale;

  const tracks = [
    { id: 3, name: 'GFX (V2)', color: 'bg-fuchsia-600', height: 'h-8', labelColor: 'text-fuchsia-400' },
    { id: 2, name: 'B-Roll (V1)', color: 'bg-emerald-500', height: 'h-10', labelColor: 'text-emerald-400' },
    { id: 1, name: 'A-Roll (V0)', color: 'bg-blue-600', height: 'h-12', labelColor: 'text-blue-400' },
  ];

  const handleMouseDown = (e: MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX);
    setScrollLeftStart(scrollContainerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX;
    const walk = (x - startX); // Scroll 1:1 with mouse movement
    scrollContainerRef.current.scrollLeft = scrollLeftStart - walk;
  };

  const adjustZoom = (delta: number) => {
    setScale(prev => Math.max(2, Math.min(50, prev + delta)));
  };

  return (
    <div className="w-full overflow-hidden bg-[#09090b] rounded-xl border border-white/10 select-none shadow-2xl">
      <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5 backdrop-blur-sm">
        <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-zinc-500">TC 00:00:00:00</span>
            <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">Sequence 01</span>
        </div>
        <span className="text-xs font-mono text-zinc-500">
          DUR {new Date(duration * 1000).toISOString().substr(11, 8)}:00
        </span>
      </div>
      
      <div 
        ref={scrollContainerRef}
        className={`overflow-x-auto timeline-scroll relative p-6 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-opacity-5 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        style={{ minHeight: '240px' }}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
      >
        <div style={{ width: `${totalWidth}px` }} className="relative transition-all duration-75 ease-out">
          
          {/* Time markers */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-50">
             {Array.from({ length: Math.ceil(duration / 10) }).map((_, i) => (
               <div 
                key={i} 
                className="absolute h-full border-l border-white/5 text-[9px] text-zinc-600 pl-1.5 pt-0 font-mono"
                style={{ left: `${i * 10 * scale}px` }}
               >
                 {i * 10}s
               </div>
             ))}
          </div>

          <div className="space-y-6 pt-2">
            {tracks.map(track => (
              <div key={track.id} className="relative w-full group/track">
                {/* Track Label */}
                <div className={`absolute -left-2 -top-4 text-[9px] uppercase font-bold tracking-widest pointer-events-none ${track.labelColor} opacity-70 group-hover/track:opacity-100 transition-opacity`}>
                  {track.name}
                </div>
                
                {/* Track Background */}
                <div className={`w-full ${track.height} bg-white/[0.02] rounded-md flex items-center relative border border-white/5`}>
                   {segments.filter(s => s.track === track.id).map(segment => (
                     <div
                        key={segment.id}
                        className={`absolute top-[2px] bottom-[2px] rounded-[2px] shadow-lg border border-white/20 group cursor-pointer hover:brightness-125 transition-all ${track.color} bg-opacity-80 backdrop-blur-sm`}
                        style={{
                          left: `${segment.start * scale}px`,
                          width: `${Math.max(2, segment.duration * scale)}px`
                        }}
                        title={`${segment.type}: ${segment.description || ''}`}
                     >
                        {/* Hover Tooltip */}
                        <div className="hidden group-hover:block absolute -top-10 left-1/2 -translate-x-1/2 z-20 bg-black/90 text-white text-[10px] p-2 rounded border border-white/10 whitespace-nowrap pointer-events-none shadow-xl backdrop-blur-md">
                          <div className="font-bold mb-0.5">{segment.description || segment.type}</div>
                          <div className="font-mono text-zinc-400">Dur: {segment.duration.toFixed(1)}s</div>
                        </div>
                     </div>
                   ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="px-4 py-3 bg-white/5 border-t border-white/5 flex justify-between items-center backdrop-blur-sm">
        <div className="flex gap-6 text-[10px] font-medium text-zinc-400 uppercase tracking-wider">
            <div className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div> A-Roll</div>
            <div className="flex items-center gap-2"><div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div> B-Roll</div>
            <div className="flex items-center gap-2"><div className="w-2 h-2 bg-fuchsia-500 rounded-full shadow-[0_0_8px_rgba(217,70,239,0.6)]"></div> GFX</div>
        </div>
        
        <div className="flex items-center gap-4">
            <div className="flex items-center bg-black/50 rounded-lg p-1 border border-white/10">
                <button onClick={() => adjustZoom(-2)} className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded-md transition-colors" title="Zoom Out">
                    <ZoomOut size={14} />
                </button>
                <div className="px-3 text-xs font-mono text-zinc-300 min-w-[3.5rem] text-center">{(scale * 10).toFixed(0)}%</div>
                <button onClick={() => adjustZoom(2)} className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded-md transition-colors" title="Zoom In">
                    <ZoomIn size={14} />
                </button>
            </div>
            <button className="text-xs text-blue-400 hover:text-blue-300 font-bold px-4 py-2 bg-blue-500/10 rounded-lg border border-blue-500/20 hover:border-blue-500/40 hover:bg-blue-500/20 transition-all flex items-center gap-2">
                <Download size={14} /> XML
            </button>
        </div>
      </div>
    </div>
  );
};

export default TimelineViz;