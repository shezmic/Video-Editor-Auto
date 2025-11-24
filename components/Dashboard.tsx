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

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; subtext: string }> = ({ title, value, icon, subtext }) => (
  <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</h3>
      <div className="p-2 bg-slate-700 rounded-lg text-blue-400">
        {icon}
      </div>
    </div>
    <div className="text-3xl font-bold text-white mb-1">{value}</div>
    <div className="text-emerald-400 text-sm font-medium">{subtext}</div>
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
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-slate-400 mt-2">Overview of your automated editing pipeline performance.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Videos Processed" 
          value={stats.videosProcessed.toString()} 
          icon={<Video size={20} />}
          subtext="+12 this week"
        />
        <StatCard 
          title="Time Saved" 
          value={`${stats.hoursSaved}h`} 
          icon={<Clock size={20} />}
          subtext="~3.1h per video"
        />
        <StatCard 
          title="Cost Efficiency" 
          value={`$${stats.moneySaved}`} 
          icon={<DollarSign size={20} />}
          subtext="vs. manual editing"
        />
        <StatCard 
          title="Retention Lift" 
          value={`+${stats.avgRetentionLift}%`} 
          icon={<TrendingUp size={20} />}
          subtext="Average improvement"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-6">Retention Comparison (Last 5 Videos)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="retention" name="Original" fill="#64748b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="optimized" name="AI Optimized" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
          <h3 className="text-lg font-semibold text-white mb-6">Processing Volume</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }}
                />
                <Line type="monotone" dataKey="optimized" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
