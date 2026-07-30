import React from 'react';
import { Droplets, Cpu, ShieldCheck, Activity, MapPin } from 'lucide-react';

export default function Header({ reservoir, onRefresh }) {
  return (
    <header className="border-b border-emerald-500/20 bg-[#0b132b]/90 backdrop-blur-md sticky top-0 z-50 py-3.5 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo & Branding */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Droplets className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white tracking-tight">Smart Narmada Canal</h1>
              <span className="px-2.5 py-0.5 text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Equity Monitor
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-2">
              <span>Sardar Sarovar Narmada Nigam Limited (SSNNL)</span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1 text-cyan-400"><MapPin className="w-3 h-3" /> Gujarat Network</span>
            </p>
          </div>
        </div>

        {/* Live Status Controls */}
        <div className="flex items-center gap-4">
          {/* IBM watsonx Badge */}
          <div className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-cyan-500/30 flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
            <div className="text-left">
              <div className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider flex items-center gap-1">
                <Cpu className="w-3 h-3" /> IBM watsonx.ai
              </div>
              <div className="text-xs font-medium text-slate-200">Granite 4-h Small LLM</div>
            </div>
          </div>

          {/* Reservoir Status */}
          <div className="hidden sm:flex items-center gap-3 px-3.5 py-1.5 rounded-lg bg-slate-900/80 border border-emerald-500/30">
            <Activity className="w-4 h-4 text-emerald-400" />
            <div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Reservoir Storage</div>
              <div className="text-xs font-bold text-emerald-400">
                {reservoir ? `${reservoir.current_level_m}m (${Math.round((reservoir.current_level_m / reservoir.full_reservoir_level_m)*100)}%)` : '138.42m (92%)'}
              </div>
            </div>
          </div>

          <button 
            onClick={onRefresh}
            className="p-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 transition-all text-xs font-medium"
            title="Refresh Live IoT Feed"
          >
            ↻ Sync IoT
          </button>
        </div>
      </div>
    </header>
  );
}
