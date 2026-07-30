import React, { useState } from 'react';
import { CalendarDays, Cpu, Sparkles, Scale, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function SchedulingView({ onGenerateSchedule, scheduleOutput, loading }) {
  const [reservoirLevel, setReservoirLevel] = useState(138.5);
  const [weatherForecast, setWeatherForecast] = useState('Sunny, 34°C, 10% Rain');

  const handleRun = () => {
    onGenerateSchedule({
      reservoir_level_m: reservoirLevel,
      weather_forecast: weatherForecast
    });
  };

  const schedules = scheduleOutput ? scheduleOutput.schedules : [
    { region_id: 'reg_head', region_name: 'Vadodara Head Reach', reach: 'head', crop: 'Paddy / Sugarcane', requested_m3s: 55, allocated_m3s: 42.9, release_hours_per_day: 8, priority_status: 'RATIONED (Warabandi)', fulfillment_pct: 78.0 },
    { region_id: 'reg_mid', region_name: 'Saurashtra Mid Reach', reach: 'mid', crop: 'Cotton / Groundnut', requested_m3s: 85, allocated_m3s: 74.8, release_hours_per_day: 12, priority_status: 'MEDIUM', fulfillment_pct: 88.0 },
    { region_id: 'reg_tail', region_name: 'Kutch Tail End', reach: 'tail', crop: 'Wheat / Cumin', requested_m3s: 95, allocated_m3s: 90.25, release_hours_per_day: 16, priority_status: 'HIGH (Tail-End Equity Protection)', fulfillment_pct: 95.0 }
  ];

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-4 rounded-xl bg-slate-900/90 border border-emerald-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded bg-emerald-500/20 text-emerald-400">
              <CalendarDays className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-bold text-white">Equitable Distribution Scheduling Agent</h2>
            <span className="px-2 py-0.5 text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded font-semibold">
              Warabandi Rule Optimizer
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Optimizes water release schedules based on crop growth stage, canal friction, weather forecasts, and strict tail-end equity protection.
          </p>
        </div>
        <button
          onClick={handleRun}
          disabled={loading}
          className="px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all shadow-md flex items-center gap-2"
        >
          <Cpu className="w-4 h-4" />
          {loading ? 'Optimizing Schedule...' : 'Generate AI Equitable Schedule'}
        </button>
      </div>

      {/* Inputs Configuration Bar */}
      <div className="glass-card p-4 rounded-xl border border-slate-700/60 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs text-slate-300 font-semibold block mb-1">Reservoir Storage Level (m)</label>
          <input 
            type="number"
            step="0.1"
            value={reservoirLevel}
            onChange={(e) => setReservoirLevel(parseFloat(e.target.value))}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:border-emerald-500 outline-none"
          />
        </div>
        <div>
          <label className="text-xs text-slate-300 font-semibold block mb-1">Weather Forecast Condition</label>
          <input 
            type="text"
            value={weatherForecast}
            onChange={(e) => setWeatherForecast(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white focus:border-emerald-500 outline-none"
          />
        </div>
      </div>

      {/* AI Schedule Justification Output */}
      {scheduleOutput?.ai_justification && (
        <div className="glass-card p-5 rounded-xl border border-emerald-500/30 bg-slate-900/90">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-wider">IBM Granite 4-h Schedule Equity Rationale</h3>
          </div>
          <pre className="text-xs text-slate-200 font-mono bg-slate-950 p-4 rounded-lg border border-slate-800 whitespace-pre-wrap leading-relaxed">
            {scheduleOutput.ai_justification}
          </pre>
        </div>
      )}

      {/* Schedule Table */}
      <div className="glass-card rounded-xl border border-slate-700/60 overflow-hidden">
        <div className="p-4 bg-slate-900/60 border-b border-slate-700/60 flex items-center justify-between">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Scale className="w-4 h-4 text-emerald-400" /> Optimized Regional Release Schedule
          </h3>
          <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded border border-emerald-500/30">
            Equity Score: 92% (High Equity)
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/90 text-slate-400 font-semibold uppercase border-b border-slate-700/60">
              <tr>
                <th className="p-3.5">Region</th>
                <th className="p-3.5">Reach Position</th>
                <th className="p-3.5">Primary Crop</th>
                <th className="p-3.5">Demand (m³/s)</th>
                <th className="p-3.5">Allocated (m³/s)</th>
                <th className="p-3.5">Daily Window</th>
                <th className="p-3.5">Fulfillment Ratio</th>
                <th className="p-3.5">Priority Policy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {schedules.map((item) => (
                <tr key={item.region_id} className="hover:bg-slate-800/40 transition-all">
                  <td className="p-3.5 font-bold text-white">{item.region_name}</td>
                  <td className="p-3.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                      item.reach === 'head' ? 'bg-indigo-500/20 text-indigo-300' :
                      item.reach === 'mid' ? 'bg-blue-500/20 text-blue-300' : 'bg-emerald-500/20 text-emerald-300'
                    }`}>
                      {item.reach} reach
                    </span>
                  </td>
                  <td className="p-3.5 text-slate-300">{item.crop}</td>
                  <td className="p-3.5 text-slate-300">{item.requested_m3s} m³/s</td>
                  <td className="p-3.5 font-bold text-emerald-400">{item.allocated_m3s} m³/s</td>
                  <td className="p-3.5 font-semibold text-cyan-300">{item.release_hours_per_day} hrs/day</td>
                  <td className="p-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${item.fulfillment_pct}%` }} />
                      </div>
                      <span className="font-bold">{item.fulfillment_pct}%</span>
                    </div>
                  </td>
                  <td className="p-3.5 text-[11px] font-medium text-slate-300">{item.priority_status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
