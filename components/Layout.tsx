import React from 'react';
import { NAV_ITEMS, APP_NAME } from '../constants';
import { AppView } from '../types';
import { Layers } from 'lucide-react';

interface LayoutProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentView, setView, children }) => {
  return (
    <div className="flex h-screen text-slate-200 overflow-hidden font-sans selection:bg-violet-500/30">
      {/* Sidebar */}
      <aside className="w-64 bg-black/40 backdrop-blur-xl border-r border-white/5 flex-shrink-0 flex flex-col z-20">
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-violet-900/20">
            <Layers size={18} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            {APP_NAME}
          </h1>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setView(item.id as AppView)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative overflow-hidden ${
                currentView === item.id 
                  ? 'text-white' 
                  : 'text-zinc-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {currentView === item.id && (
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 to-blue-600/10 border-l-2 border-violet-500 opacity-100" />
              )}
              <item.icon size={18} className={`relative z-10 transition-colors ${currentView === item.id ? 'text-violet-400' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="bg-zinc-900/50 rounded-lg p-3 text-xs text-zinc-500 border border-white/5 backdrop-blur-sm">
            <div className="font-bold text-zinc-400 mb-2 uppercase tracking-wider text-[10px]">System Status</div>
            <div className="flex justify-between items-center mb-1">
              <span>GPU Workers</span>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-emerald-500 font-medium">Online</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span>API Quota</span>
              <span className="text-blue-400 font-medium">85%</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative z-10">
        <div className="p-8 max-w-[1600px] mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;