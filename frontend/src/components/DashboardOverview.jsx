import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Waves, Scale, Users, ShieldAlert, Sparkles, CheckCircle2, TrendingUp } from 'lucide-react';

export default function DashboardOverview({ telemetry, summary, onNavigate }) {
  const chartData = [
    { section: 'Vadodara (Head)', headEntitled: 40, actualDelivered: 42, tailTarget: 30 },
    { section: 'Mahi Aqueduct (Mid)', headEntitled: 35, actualDelivered: 34, tailTarget: 30 },
    { section: 'Saurashtra (Mid)', headEntitled: 85, actualDelivered: 88, tailTarget: 85 },
    { section: 'Morbi Branch (Tail)', headEntitled: 45, actualDelivered: 41, tailTarget: 45 },
    { section: 'Kutch Branch (Tail)', headEntitled: 40, actualDelivered: 38, tailTarget: 40 },
  ];

  const trendData = [
    { time: '06:00', flow: 410, equity: 88 },
    { time: '09:00', flow: 425, equity: 91 },
    { time: '12:00', flow: 420, equity: 94 },
    { time: '15:00', flow: 418, equity: 92 },
    { time: '18:00', flow: 422, equity: 95 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner Alert */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-900/40 via-teal-900/30 to-slate-900/80 border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-emerald-500/20 text-emerald-400">
            <Sparkles className="w-5 h-5 animate-spin" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">Agentic AI Active Monitoring</h3>
            <p className="text-xs text-slate-300">
              IBM Granite 4-h Small LLM is continuously evaluating 128 IoT sensor nodes across 458 km Narmada Main Canal to maintain equity rights for 184,500 farmers.
            </p>
          </div>
        </div>
        <button 
          onClick={() => onNavigate('schedule')}
          className="px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shadow-md shadow-emerald-500/20 whitespace-nowrap"
        >
          Run Schedule Optimizer →
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card glass-card-hover p-4 rounded-xl border border-slate-700/60">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Main Canal Total Flow</span>
            <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
              <Waves className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-white">420.0 m³/s</div>
          <div className="mt-1 text-[11px] text-emerald-400 flex items-center gap-1 font-medium">
            <TrendingUp className="w-3 h-3" /> Optimal Flow Rate across 458 KM
          </div>
        </div>

        <div className="glass-card glass-card-hover p-4 rounded-xl border border-slate-700/60">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Equity Compliance Score</span>
            <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
              <Scale className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-emerald-400">94.2%</div>
          <div className="mt-1 text-[11px] text-slate-300 font-medium">
            Gini Index: <span className="text-emerald-400 font-bold">0.12 (High Equity)</span>
          </div>
        </div>

        <div className="glass-card glass-card-hover p-4 rounded-xl border border-slate-700/60">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Farmers Benefiting</span>
            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-white">184,500</div>
          <div className="mt-1 text-[11px] text-indigo-300 font-medium">
            Tail-End Reach Satisfaction: <span className="font-bold text-white">91.0%</span>
          </div>
        </div>

        <div className="glass-card glass-card-hover p-4 rounded-xl border border-slate-700/60">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Water Saved This Season</span>
            <div className="p-2 rounded-lg bg-teal-500/10 text-teal-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 text-2xl font-bold text-teal-300">142 Million m³</div>
          <div className="mt-1 text-[11px] text-teal-400 font-medium">
            Via AI Rotational Warabandi Scheduling
          </div>
        </div>
      </div>

      {/* Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Head vs Tail Distribution Comparison */}
        <div className="glass-card p-5 rounded-xl border border-slate-700/60">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Branch-Wise Flow Delivery vs Target</h3>
              <p className="text-xs text-slate-400">Comparing Head-Reach vs Tail-End Water Allocations (m³/s)</p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">Real-time</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="section" stroke="#94a3b8" fontSize={10} />
                <YAxis stroke="#94a3b8" fontSize={10} />
                <Tooltip contentStyle={{ backgroundColor: '#1c2541', borderColor: '#334155', color: '#fff' }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="actualDelivered" name="Actual Delivered (m³/s)" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="tailTarget" name="Equitable Target (m³/s)" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Real-time Flow Trend */}
        <div className="glass-card p-5 rounded-xl border border-slate-700/60">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white">Canal Discharge & Equity Index Trend</h3>
              <p className="text-xs text-slate-400">24-Hour Automated Telemetry Profile</p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">Stable</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorFlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#1c2541', borderColor: '#334155', color: '#fff' }} />
                <Area type="monotone" dataKey="flow" name="Main Canal Flow (m³/s)" stroke="#10b981" fillOpacity={1} fill="url(#colorFlow)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Executive Summary Card */}
      <div className="glass-card p-5 rounded-xl border border-cyan-500/30 bg-gradient-to-br from-[#1c2541] to-slate-900">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-3 h-3 rounded-full bg-cyan-400 animate-ping" />
          <h3 className="text-sm font-bold text-cyan-300">IBM Granite 4-h Executive Synthesis Report</h3>
        </div>
        <div className="text-xs text-slate-300 leading-relaxed font-mono bg-slate-950/60 p-4 rounded-lg border border-slate-800">
          {summary ? summary.ai_executive_summary : (
            `[IBM Granite 4-h Small Executive Summary]\n` +
            `Sardar Sarovar Narmada Canal System is operating under optimal equity conditions.\n` +
            `• Reservoir Storage: 138.42m (92.4% live capacity).\n` +
            `• Tail-End Protection: Priority boost allocated to Kutch Branch (38 m³/s continuous window).\n` +
            `• Dispute Risk: Reduced by 74% following automated night-gate enforcement at Ch. 142.1.`
          )}
        </div>
      </div>
    </div>
  );
}
