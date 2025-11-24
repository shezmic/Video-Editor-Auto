import React from 'react';
import { Save } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8">System Settings</h1>
      
      <div className="space-y-8">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
           <h2 className="text-xl font-bold text-white mb-4">API Configuration</h2>
           <p className="text-slate-400 text-sm mb-6">
             Manage keys for external services. Keys are stored locally in your browser session.
           </p>
           
           <div className="space-y-4">
             <div>
               <label className="block text-sm font-medium text-slate-300 mb-1">Google Gemini API Key</label>
               <input 
                 type="password" 
                 placeholder="AIzaSy..." 
                 className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-blue-500 outline-none"
               />
               <p className="text-xs text-slate-500 mt-1">Required for Smart Analyzer features.</p>
             </div>

             <div>
               <label className="block text-sm font-medium text-slate-300 mb-1">Pexels API Key</label>
               <input 
                 type="password" 
                 placeholder="px_..." 
                 className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-blue-500 outline-none"
               />
               <p className="text-xs text-slate-500 mt-1">Required for automated B-Roll fetching.</p>
             </div>
           </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
           <h2 className="text-xl font-bold text-white mb-4">Export Preferences</h2>
           
           <div className="space-y-4">
             <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-medium">Timeline Format</div>
                  <div className="text-slate-400 text-xs">Default format for exported timelines</div>
                </div>
                <select className="bg-slate-900 border border-slate-700 text-white rounded px-3 py-1 text-sm outline-none">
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
                <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                    <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-blue-600"/>
                    <label htmlFor="toggle" className="toggle-label block overflow-hidden h-5 rounded-full bg-slate-700 cursor-pointer"></label>
                </div>
             </div>
           </div>
        </div>
        
        <div className="flex justify-end">
           <button className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2">
             <Save size={18} /> Save Changes
           </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
