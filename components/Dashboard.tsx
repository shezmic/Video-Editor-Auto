import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { Clock, DollarSign, TrendingUp, Video } from 'lucide-react';
import { ProcessingStats } from '../types';

const data = [
  { name: 'Video A', retention: 45, optimized: 65 },
  { name: 'Video B', retention: 38, optimized: 58 },
  { name: 'Video C', retention: 52, optimized: 72 },
  { name: 'Video D', retention: 41, optimized: 68 },
  { name: 'Video E', retention: 48, optimized: 75 },
];

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; subtext: string; trend?: string }> = ({ title, value, icon, subtext, trend }) => (
  <div className="glass-panel p-6 rounded-xl hover:border-white/10 transition-colors group">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-zinc-400 text-xs font-bold uppercase tracking-widest">{title}</h3>
      <div className="p-2 bg-zinc-800/50 rounded-lg text-zinc-400 group-hover:text-white group-hover:bg-white/10 transition-all">
        {icon}
      </div>
    </div>
    <div className="text-3xl font-bold text-white mb-1 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">{value}</div>
    <div className={`text-sm font-medium ${trend === 'up' ? 'text-emerald-400' : 'text-zinc-500'}`}>{subtext}</div>
  </div>
);

const Dashboard: React.FC = () => {
  // Mock aggregated stats
  const stats: ProcessingStats = {
    videosProcessed: 124,
    hoursSaved: 382,
    moneySaved: 4250,
    avgRetentionLift: 28
  };

  return (
    <div className="space-y-6">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">Dashboard</h1>
        <p className="text-zinc-400 mt-2 text-sm">Real-time overview of automated pipeline metrics.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Videos Processed" 
          value={stats.videosProcessed.toString()} 
          icon={<Video size={18} />}
          subtext="+12 this week"
          trend="up"
        />
        <StatCard 
          title="Time Saved" 
          value={`${stats.hoursSaved}h`} 
          icon={<Clock size={18} />}
          subtext="~3.1h per video"
          trend="up"
        />
        <StatCard 
          title="Cost Efficiency" 
          value={`$${stats.moneySaved}`} 
          icon={<DollarSign size={18} />}
          subtext="vs. manual editing"
          trend="up"
        />
        <StatCard 
          title="Retention Lift" 
          value={`+${stats.avgRetentionLift}%`} 
          icon={<TrendingUp size={18} />}
          subtext="Avg. improvement"
          trend="up"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
        <div className="glass-panel p-6 rounded-xl">
          <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider text-zinc-400">Retention Analytics</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', color: '#fff', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Bar dataKey="retention" name="Original" fill="#3f3f46" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="optimized" name="AI Optimized" fill="#8b5cf6" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-xl">
          <h3 className="text-sm font-bold text-white mb-6 uppercase tracking-wider text-zinc-400">Processing Volume</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <defs>
                  <linearGradient id="colorOptimized" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', color: '#fff', borderRadius: '8px' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="optimized" 
                  stroke="#10b981" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: '#18181b', strokeWidth: 2 }} 
                  activeDot={{ r: 6, fill: '#10b981' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;