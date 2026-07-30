import logging
from typing import Dict, Any, List
from granite_client import generate_granite_response

class CanalFlowMonitoringAgent:
    """
    Monitors real-time canal water levels, flow rates, reservoir status, and detects leakages or abnormal flow conditions.
    """
    def __init__(self):
        self.agent_name = "Canal Flow Monitoring Agent"

    def analyze_telemetry(self, telemetry_data: List[Dict[str, Any]]) -> Dict[str, Any]:
        anomalies = []
        total_flow = 0.0
        
        for station in telemetry_data:
            flow_rate = station.get("flow_rate_m3s", 0)
            expected = station.get("expected_flow_m3s", flow_rate)
            level = station.get("water_level_m", 0)
            capacity = station.get("max_level_m", 5.0)
            
            total_flow += flow_rate
            variance = ((flow_rate - expected) / expected) * 100 if expected > 0 else 0
            
            # Anomaly check: >15% drop indicates seepage/theft, level >92% indicates breach risk
            if variance < -15.0:
                anomalies.append({
                    "station_id": station.get("id"),
                    "station_name": station.get("name"),
                    "reach_type": station.get("reach_type"),
                    "issue": "Abnormal Flow Drop / Potential Seepage or Theft",
                    "variance_pct": round(variance, 1),
                    "current_flow": flow_rate,
                    "expected_flow": expected
                })
            elif (level / capacity) > 0.92:
                anomalies.append({
                    "station_id": station.get("id"),
                    "station_name": station.get("name"),
                    "reach_type": station.get("reach_type"),
                    "issue": "High Level Breach Risk",
                    "fill_ratio": round(level / capacity * 100, 1),
                    "current_flow": flow_rate
                })

        # Synthesize recommendation using IBM Granite LLM
        prompt = (
            f"Canal Telemetry Status:\n"
            f"Total Flow: {round(total_flow, 1)} m³/s across {len(telemetry_data)} stations.\n"
            f"Detected Anomalies: {anomalies}\n"
            f"Provide a concise operational diagnostic and gate control action plan."
        )
        system_prompt = "You are the SSNNL Canal Flow Monitoring AI Agent. Provide expert diagnostic and gate adjustment steps."
        
        ai_diagnostic = generate_granite_response(prompt, system_prompt)
        
        return {
            "agent": self.agent_name,
            "status": "ANOMALY_DETECTED" if anomalies else "HEALTHY",
            "total_flow_m3s": round(total_flow, 1),
            "anomalies_count": len(anomalies),
            "anomalies": anomalies,
            "ai_diagnostic": ai_diagnostic
        }

flow_agent = CanalFlowMonitoringAgent()
