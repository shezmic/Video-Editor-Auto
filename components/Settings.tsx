import React from 'react';
import { Save, Sliders } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">System Configuration</h1>
      <p className="text-zinc-400 text-sm mb-10">Manage export formats and pipeline defaults.</p>
      
      <div className="space-y-8">
        <div className="glass-panel p-8 rounded-xl border border-white/5">
           <div className="flex items-center gap-4 mb-8">
             <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/20">
               <Sliders size={20} />
             </div>
             <div>
               <h2 className="text-lg font-bold text-white">Export Preferences</h2>
               <div className="text-zinc-500 text-xs mt-1">Configure NLE compatibility</div>
             </div>
           </div>
           
           <div className="space-y-6">
             <div className="flex items-center justify-between group">
                <div>
                  <div className="text-zinc-300 font-medium text-sm group-hover:text-white transition-colors">Timeline Format</div>
                  <div className="text-zinc-500 text-xs mt-1">Target Non-Linear Editor</div>
                </div>
                <select className="bg-black border border-zinc-800 text-zinc-300 rounded-lg px-4 py-2 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all cursor-pointer hover:bg-zinc-900">
                  <option>Adobe Premiere Pro (.xml)</option>
                  <option>DaVinci Resolve (.xml)</option>
                  <option>Final Cut Pro (.fcpxml)</option>
                </select>
             </div>

             <div className="w-full h-px bg-zinc-800"></div>

             <div className="flex items-center justify-between group">
                <div>
                  <div className="text-zinc-300 font-medium text-sm group-hover:text-white transition-colors">Include MOGRTs</div>
                  <div className="text-zinc-500 text-xs mt-1">Generate placeholder graphics</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-zinc-400 after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 peer-checked:after:bg-white"></div>
                </label>
             </div>
           </div>
        </div>
        
        <div className="flex justify-end">
           <button className="bg-white text-black hover:bg-zinc-200 px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all transform hover:-translate-y-0.5">
             <Save size={18} /> Save Configuration
           </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;