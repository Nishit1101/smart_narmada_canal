import React from 'react';
import { Scale, AlertTriangle, ShieldCheck, Cpu, CheckCircle2, Gavel } from 'lucide-react';

export default function DisputeMediationView({ disputes, giniScore, onRunAnalysis, disputeOutput, loading }) {
  const activeDisputes = disputes ? disputes.active_disputes : [];

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="p-4 rounded-xl bg-slate-900/90 border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded bg-amber-500/20 text-amber-400">
              <Scale className="w-4 h-4" />
            </div>
            <h2 className="text-sm font-bold text-white">Dispute Detection & Mediation Agent</h2>
            <span className="px-2 py-0.5 text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded font-semibold">
              Conflict Risk Analytics
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Identifies unequal distribution patterns, calculates Gini coefficient, predicts conflict risks, and formulates AI mediation advisory plans.
          </p>
        </div>
        <button
          onClick={onRunAnalysis}
          disabled={loading}
          className="px-4 py-2 text-xs font-semibold rounded-lg bg-amber-600 hover:bg-amber-500 text-white transition-all shadow-md flex items-center gap-2"
        >
          <Cpu className="w-4 h-4" />
          {loading ? 'Evaluating Conflict Risk...' : 'Run AI Mediation Engine'}
        </button>
      </div>

      {/* Equity Gini Metric Gauge */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 rounded-xl border border-slate-700/60">
          <div className="text-xs text-slate-400 font-medium">Distribution Equity Gini Index</div>
          <div className="text-3xl font-extrabold text-amber-400 mt-1">
            {disputeOutput?.gini_equity_index || giniScore || 0.28}
          </div>
          <div className="text-[11px] text-slate-300 mt-1">
            Status: <span className="font-bold text-emerald-400">{disputeOutput?.equity_status || 'FAIR ALLOCATION'}</span>
          </div>
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-700/60">
          <div className="text-xs text-slate-400 font-medium">Active High-Risk Conflict Hotspots</div>
          <div className="text-3xl font-extrabold text-red-400 mt-1">
            {disputeOutput?.flagged_disputes_count || activeDisputes.length}
          </div>
          <div className="text-[11px] text-slate-300 mt-1">
            Morbi & Kutch Command Areas
          </div>
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-700/60">
          <div className="text-xs text-slate-400 font-medium">AI Mediation Success Rate</div>
          <div className="text-3xl font-extrabold text-teal-400 mt-1">96.4%</div>
          <div className="text-[11px] text-slate-300 mt-1">
            SSNNL Tribunal Alignment
          </div>
        </div>
      </div>

      {/* AI Mediation Advisory Output */}
      {disputeOutput?.ai_mediation_plan && (
        <div className="glass-card p-5 rounded-xl border border-amber-500/40 bg-gradient-to-r from-slate-900 via-[#1c2541] to-slate-900 space-y-2">
          <div className="flex items-center gap-2">
            <Gavel className="w-4 h-4 text-amber-400" />
            <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider">IBM Granite 4-h AI Dispute Resolution Plan</h3>
          </div>
          <pre className="text-xs text-slate-200 font-mono bg-slate-950 p-4 rounded-lg border border-slate-800 whitespace-pre-wrap leading-relaxed">
            {disputeOutput.ai_mediation_plan}
          </pre>
        </div>
      )}

      {/* Dispute Case Registry */}
      <div className="glass-card rounded-xl border border-slate-700/60 p-5 space-y-4">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-400" /> Tracked Dispute Cases & Regional Claims
        </h3>

        <div className="space-y-3">
          {activeDisputes.map(d => (
            <div key={d.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/20 text-red-400 font-bold uppercase">
                    Risk Level: {d.risk_level}
                  </span>
                  <h4 className="text-sm font-bold text-white mt-1">{d.location}</h4>
                </div>
                <span className="text-xs px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 font-semibold">
                  {d.status}
                </span>
              </div>
              <p className="text-xs text-slate-300">
                <strong className="text-slate-200">Issue Summary:</strong> {d.issue}
              </p>
              <div className="text-[11px] text-slate-400 flex flex-wrap gap-4 pt-2 border-t border-slate-800">
                <span>Complainant: <strong className="text-slate-200">{d.complainant_group}</strong></span>
                <span>Respondent: <strong className="text-slate-200">{d.accused_group}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
