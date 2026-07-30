import React, { useState } from 'react';
import { BellRing, Send, Smartphone, Globe, CheckCircle2, MessageSquare } from 'lucide-react';

export default function FarmerAlertsView({ farmers, alertLogs, onSendAlert, alertOutput, loading }) {
  const [selectedFarmer, setSelectedFarmer] = useState(farmers[0] || {});
  const [customMsg, setCustomMsg] = useState('');

  const handleDispatch = (e) => {
    e.preventDefault();
    onSendAlert({
      farmer_id: selectedFarmer.id || 'F-101',
      farmer_name: selectedFarmer.name || 'Ramesh Patel',
      district: selectedFarmer.district || 'Kutch / Anjar',
      reach: selectedFarmer.reach || 'tail',
      crop: selectedFarmer.crop || 'Wheat',
      scheduled_start: '20:00 PM Today',
      duration_hrs: selectedFarmer.water_rights_hours || 14
    });
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-4 rounded-xl bg-slate-900/90 border border-indigo-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded bg-indigo-500/20 text-indigo-400">
              <BellRing className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-bold text-white">Farmer Water Availability Alert Agent</h2>
            <span className="px-2 py-0.5 text-[10px] bg-indigo-500/10 text-indigo-300 border border-indigo-500/30 rounded font-semibold">
              Multilingual Dispatcher (Gujarati / English)
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Notifies farmers regarding water release schedules, expected availability, maintenance updates, and emergency alerts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Dispatcher Form */}
        <div className="glass-card p-5 rounded-xl border border-slate-700/60 lg:col-span-1 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Send className="w-4 h-4 text-indigo-400" /> Dispatch Farmer Alert
          </h3>

          <form onSubmit={handleDispatch} className="space-y-3">
            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Target Farmer / Command Region</label>
              <select
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:border-indigo-500 outline-none"
                value={selectedFarmer.id}
                onChange={(e) => {
                  const f = farmers.find(item => item.id === e.target.value);
                  if (f) setSelectedFarmer(f);
                }}
              >
                {farmers.map(f => (
                  <option key={f.id} value={f.id}>
                    {f.name} ({f.district} - {f.reach.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-1 text-xs">
              <div className="text-slate-400">Selected Farmer Profile:</div>
              <div className="font-bold text-white">{selectedFarmer.name || 'Ramesh Patel'}</div>
              <div className="text-slate-300">District: {selectedFarmer.district || 'Kutch'}</div>
              <div className="text-slate-300">Crop: {selectedFarmer.crop || 'Cotton & Wheat'}</div>
              <div className="text-indigo-400 font-semibold">Water Rights: {selectedFarmer.water_rights_hours || 14} Hours</div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Smartphone className="w-4 h-4" />
              {loading ? 'Dispatching...' : 'Dispatch Multilingual Alert'}
            </button>
          </form>
        </div>

        {/* Live Notification Preview & Logs */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Crafted Alert Output */}
          {alertOutput?.messages && (
            <div className="glass-card p-5 rounded-xl border border-indigo-500/40 bg-gradient-to-br from-[#1c2541] to-slate-900 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                  <Globe className="w-4 h-4" /> Live Mobile Broadcast Preview
                </h3>
                <span className="text-[10px] px-2 py-0.5 bg-emerald-500/20 text-emerald-400 rounded font-bold">
                  ✓ SENT VIA SMS & WHATSAPP
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Gujarati */}
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-[10px] font-bold text-cyan-400 uppercase">ગુજરાતી સંસ્કરણ (Gujarati)</div>
                  <p className="text-xs text-slate-200 leading-relaxed font-medium">
                    {alertOutput.messages.gujarati}
                  </p>
                </div>
                {/* English */}
                <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                  <div className="text-[10px] font-bold text-indigo-400 uppercase">English Version</div>
                  <p className="text-xs text-slate-200 leading-relaxed font-medium">
                    {alertOutput.messages.english}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Broadcast Logs */}
          <div className="glass-card rounded-xl border border-slate-700/60 p-5 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-400" /> Recent Alert Transmission Logs
            </h3>

            <div className="space-y-2">
              {alertLogs.map((log) => (
                <div key={log.id} className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{log.farmer}</span>
                      <span className="text-[10px] px-1.5 py-0.2 bg-slate-800 text-slate-400 rounded">{log.district}</span>
                    </div>
                    <p className="text-slate-300 mt-1">{log.message_en}</p>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold whitespace-nowrap flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {log.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
