import React from 'react';
import { LayoutDashboard, Waves, CalendarDays, BellRing, Scale, Bot } from 'lucide-react';

export default function NavigationTabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'dashboard', label: 'Executive Dashboard', icon: LayoutDashboard, agent: 'System Core' },
    { id: 'telemetry', label: 'Flow & Leakage Monitor', icon: Waves, agent: 'Canal Flow Monitoring Agent' },
    { id: 'schedule', label: 'Equitable Schedule Generator', icon: CalendarDays, agent: 'Equitable Distribution Agent' },
    { id: 'alerts', label: 'Farmer Alert Center', icon: BellRing, agent: 'Water Availability Alert Agent' },
    { id: 'disputes', label: 'Dispute & Equity Matrix', icon: Scale, agent: 'Dispute Detection & Mediation Agent' },
    { id: 'rag', label: 'Watsonx Policy Assistant', icon: Bot, agent: 'IBM Granite Policy RAG' },
  ];

  return (
    <div className="bg-[#1c2541]/60 border-b border-slate-700/50 px-6 py-2">
      <div className="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg font-medium text-xs whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20 border border-emerald-400/30'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white border border-transparent'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-200' : 'text-emerald-400'}`} />
              <div className="text-left">
                <div>{tab.label}</div>
                <div className={`text-[9px] ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>{tab.agent}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
