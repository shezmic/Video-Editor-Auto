import React from 'react';
import { Save, Sliders } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8">System Settings</h1>
      
      <div className="space-y-8">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
           <div className="flex items-center gap-3 mb-4">
             <div className="p-2 bg-slate-700 rounded-lg text-blue-400">
               <Sliders size={20} />
             </div>
             <h2 className="text-xl font-bold text-white">Export Preferences</h2>
           </div>
           
           <div className="space-y-4">
             <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Timeline Format</div>
                  <div className="text-slate-400 text-xs">Default format for exported timelines</div>
                </div>
                <select className="bg-slate-900 border border-slate-700 text-white rounded px-3 py-1 text-sm outline-none focus:border-blue-500">
                  <option>Adobe Premiere Pro (.xml)</option>
                  <option>DaVinci Resolve (.xml)</option>
                  <option>Final Cut Pro (.fcpxml)</option>
                </select>
             </div>

             <div className="flex items-center justify-between border-t border-slate-700 pt-4">
                <div>
                  <div className="text-white font-medium">Use MOGRT Placeholders</div>
                  <div className="text-slate-400 text-xs">Include Motion Graphics Templates in XML</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
             </div>
           </div>
        </div>
        
        <div className="flex justify-end">
           <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2 shadow-lg shadow-blue-900/20 transition-all">
             <Save size={18} /> Save Changes
           </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;