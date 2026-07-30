import React, { useState } from 'react';
import { Waves, AlertTriangle, Sliders, Cpu, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function FlowMonitoringView({ telemetry, onUpdateGate, onRunAnalysis, aiDiagnostic, loading }) {
  const [selectedStation, setSelectedStation] = useState(null);

  const stations = telemetry ? telemetry.stations : [];

  return (
    <div className="space-y-6">
      {/* Agent Banner */}
      <div className="p-4 rounded-xl bg-slate-900/90 border border-teal-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded bg-teal-500/20 text-teal-400">
              <Waves className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-bold text-white">Canal Flow Monitoring Agent</h2>
            <span className="px-2 py-0.5 text-[10px] bg-teal-500/10 text-teal-400 border border-teal-500/30 rounded font-semibold">
              Live Sensor Stream
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time IoT telemetry tracking water level, velocity, seepage losses, and radial gate openings across Gujarat branches.
          </p>
        </div>
        <button
          onClick={onRunAnalysis}
          disabled={loading}
          className="px-4 py-2 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white transition-all shadow-md flex items-center gap-2"
        >
          <Cpu className="w-4 h-4" />
          {loading ? 'Analyzing Telemetry...' : 'Run Agent Anomaly Diagnostic'}
        </button>
      </div>

      {/* AI Diagnostic Output Card */}
      {aiDiagnostic && (
        <div className="glass-card p-5 rounded-xl border border-teal-500/40 bg-gradient-to-r from-slate-900 via-[#1c2541] to-slate-900">
          <div className="flex items-center gap-2 mb-2">
            <Cpu className="w-4 h-4 text-teal-400" />
            <h3 className="text-xs font-bold text-teal-300 uppercase tracking-wider">IBM Granite Flow Monitoring Agent Output</h3>
          </div>
          <pre className="text-xs text-slate-200 font-mono bg-slate-950 p-4 rounded-lg border border-slate-800 whitespace-pre-wrap leading-relaxed">
            {aiDiagnostic}
          </pre>
        </div>
      )}

      {/* Station Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stations.map((stn) => {
          const isWarning = stn.status === 'WARNING' || stn.status === 'DEFICIT';
          const fillRatio = Math.round((stn.water_level_m / stn.max_level_m) * 100);

          return (
            <div 
              key={stn.id}
              className={`glass-card p-5 rounded-xl border transition-all ${
                isWarning ? 'border-amber-500/50 bg-amber-950/10' : 'border-slate-700/60 hover:border-emerald-500/40'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                    stn.reach_type === 'head' ? 'bg-indigo-500/20 text-indigo-300' :
                    stn.reach_type === 'mid' ? 'bg-blue-500/20 text-blue-300' : 'bg-orange-500/20 text-orange-300'
                  }`}>
                    {stn.reach_type} reach • KM {stn.km_mark}
                  </span>
                  <h4 className="text-sm font-bold text-white mt-1.5">{stn.name}</h4>
                </div>
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded flex items-center gap-1 ${
                  stn.status === 'NORMAL' ? 'bg-emerald-500/20 text-emerald-400' :
                  stn.status === 'WARNING' ? 'bg-amber-500/20 text-amber-400' : 'bg-red-500/20 text-red-400'
                }`}>
                  {stn.status === 'NORMAL' ? <CheckCircle2 className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                  {stn.status}
                </span>
              </div>

              {/* Water Fill Bar */}
              <div className="mt-4 space-y-1">
                <div className="flex justify-between text-xs text-slate-300 font-medium">
                  <span>Water Level</span>
                  <span>{stn.water_level_m}m / {stn.max_level_m}m ({fillRatio}%)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      fillRatio > 85 ? 'bg-amber-400' : fillRatio < 50 ? 'bg-red-400' : 'bg-emerald-400'
                    }`}
                    style={{ width: `${fillRatio}%` }}
                  />
                </div>
              </div>

              {/* Sensor Metrics */}
              <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-700/50 text-xs">
                <div>
                  <div className="text-slate-400 text-[10px]">Flow Rate</div>
                  <div className="font-bold text-emerald-400 text-sm">{stn.flow_rate_m3s} m³/s</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[10px]">Expected Target</div>
                  <div className="font-semibold text-slate-300">{stn.expected_flow_m3s} m³/s</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[10px]">Velocity</div>
                  <div className="font-medium text-slate-300">{stn.flow_velocity_ms} m/s</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[10px]">Radial Gate Opening</div>
                  <div className="font-bold text-cyan-400">{stn.gate_opening_pct}%</div>
                </div>
              </div>

              {/* Control Gate Interactive Slider */}
              <div className="mt-4 pt-3 border-t border-slate-700/50">
                <label className="text-[11px] text-slate-300 font-semibold flex items-center justify-between">
                  <span className="flex items-center gap-1"><Sliders className="w-3 h-3 text-cyan-400" /> Adjust Radial Gate</span>
                  <span className="text-cyan-400">{stn.gate_opening_pct}%</span>
                </label>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={stn.gate_opening_pct}
                  onChange={(e) => onUpdateGate(stn.id, parseInt(e.target.value))}
                  className="w-full mt-1.5 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
