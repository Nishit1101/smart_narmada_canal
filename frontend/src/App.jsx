import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import NavigationTabs from './components/NavigationTabs';
import DashboardOverview from './components/DashboardOverview';
import FlowMonitoringView from './components/FlowMonitoringView';
import SchedulingView from './components/SchedulingView';
import FarmerAlertsView from './components/FarmerAlertsView';
import DisputeMediationView from './components/DisputeMediationView';
import PolicyRagAssistant from './components/PolicyRagAssistant';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [telemetry, setTelemetry] = useState(null);
  const [dashboardSummary, setDashboardSummary] = useState(null);
  const [scheduleOutput, setScheduleOutput] = useState(null);
  const [alertLogs, setAlertLogs] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [alertOutput, setAlertOutput] = useState(null);
  const [disputes, setDisputes] = useState(null);
  const [disputeOutput, setDisputeOutput] = useState(null);
  const [aiFlowDiagnostic, setAiFlowDiagnostic] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTelemetry = async () => {
    try {
      const res = await fetch('/api/telemetry');
      if (res.ok) {
        const data = await res.json();
        setTelemetry(data);
      }
    } catch (err) {
      console.warn("Using offline telemetry mock", err);
    }
  };

  const fetchDashboardSummary = async () => {
    try {
      const res = await fetch('/api/ai/dashboard/summary');
      if (res.ok) {
        const data = await res.json();
        setDashboardSummary(data);
      }
    } catch (err) {
      console.warn("Unable to fetch dashboard summary", err);
    }
  };

  const fetchFarmersAndAlerts = async () => {
    try {
      const resF = await fetch('/api/alerts/farmers');
      if (resF.ok) {
        const dataF = await resF.json();
        setFarmers(dataF.farmers || []);
      }
      const resL = await fetch('/api/alerts/logs');
      if (resL.ok) {
        const dataL = await resL.json();
        setAlertLogs(dataL.logs || []);
      }
    } catch (err) {
      console.warn("Alerts fetch error", err);
    }
  };

  const fetchDisputes = async () => {
    try {
      const res = await fetch('/api/disputes');
      if (res.ok) {
        const data = await res.json();
        setDisputes(data);
      }
    } catch (err) {
      console.warn("Disputes fetch error", err);
    }
  };

  useEffect(() => {
    fetchTelemetry();
    fetchDashboardSummary();
    fetchFarmersAndAlerts();
    fetchDisputes();

    // Auto sync telemetry every 10 seconds
    const interval = setInterval(fetchTelemetry, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleGateUpdate = async (stationId, gatePct) => {
    try {
      const res = await fetch('/api/telemetry/gate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ station_id: stationId, gate_opening_pct: gatePct })
      });
      if (res.ok) {
        fetchTelemetry();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleRunFlowAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/flow/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stations: telemetry?.stations || [] })
      });
      if (res.ok) {
        const data = await res.json();
        setAiFlowDiagnostic(data.ai_diagnostic);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateSchedule = async (payload) => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/schedule/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        setScheduleOutput(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSendAlert = async (payload) => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/alerts/compose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        setAlertOutput(data);

        // Also record in log
        await fetch('/api/alerts/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            farmer_name: payload.farmer_name,
            district: payload.district,
            message_en: data.messages.english,
            message_gu: data.messages.gujarati
          })
        });
        fetchFarmersAndAlerts();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRunDisputeAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/disputes/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      if (res.ok) {
        const data = await res.json();
        setDisputeOutput(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAskRag = async (query) => {
    setLoading(true);
    try {
      const res = await fetch('/api/ai/rag/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      if (res.ok) {
        return await res.json();
      }
      throw new Error("API error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b132b] text-slate-100 flex flex-col font-sans">
      <Header reservoir={telemetry?.reservoir} onRefresh={fetchTelemetry} />
      <NavigationTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        {activeTab === 'dashboard' && (
          <DashboardOverview 
            telemetry={telemetry} 
            summary={dashboardSummary} 
            onNavigate={setActiveTab} 
          />
        )}

        {activeTab === 'telemetry' && (
          <FlowMonitoringView 
            telemetry={telemetry} 
            onUpdateGate={handleGateUpdate}
            onRunAnalysis={handleRunFlowAnalysis}
            aiDiagnostic={aiFlowDiagnostic}
            loading={loading}
          />
        )}

        {activeTab === 'schedule' && (
          <SchedulingView 
            onGenerateSchedule={handleGenerateSchedule}
            scheduleOutput={scheduleOutput}
            loading={loading}
          />
        )}

        {activeTab === 'alerts' && (
          <FarmerAlertsView 
            farmers={farmers}
            alertLogs={alertLogs}
            onSendAlert={handleSendAlert}
            alertOutput={alertOutput}
            loading={loading}
          />
        )}

        {activeTab === 'disputes' && (
          <DisputeMediationView 
            disputes={disputes}
            giniScore={disputes?.equity_gini_score}
            onRunAnalysis={handleRunDisputeAnalysis}
            disputeOutput={disputeOutput}
            loading={loading}
          />
        )}

        {activeTab === 'rag' && (
          <PolicyRagAssistant 
            onAskQuestion={handleAskRag}
            loading={loading}
          />
        )}
      </main>

      <footer className="border-t border-slate-800 py-4 text-center text-xs text-slate-500 bg-[#0b132b]">
        Smart Narmada Canal Water Distribution & Equity Monitor • Powered by IBM watsonx.ai & Granite 4-h Small LLM
      </footer>
    </div>
  );
}
