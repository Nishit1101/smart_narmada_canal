import logging
from typing import Dict, Any, List
from granite_client import generate_granite_response

class DisputeDetectionMediationAgent:
    """
    Identifies unequal water distribution patterns, predicts potential conflicts,
    and recommends corrective actions for irrigation authorities.
    """
    def __init__(self):
        self.agent_name = "Dispute Detection & Mediation Agent"

    def analyze_equity_and_disputes(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        canal_sections = input_data.get("sections", [
            {"name": "Vadodara Head Reach", "supplied_pct": 105, "complaints": 2, "reach": "head"},
            {"name": "Saurashtra Mid Reach", "supplied_pct": 92, "complaints": 5, "reach": "mid"},
            {"name": "Morbi Sub-Branch", "supplied_pct": 74, "complaints": 18, "reach": "tail"},
            {"name": "Kutch Tail End", "supplied_pct": 62, "complaints": 34, "reach": "tail"}
        ])

        dispute_risks = []
        for sec in canal_sections:
            supplied = sec["supplied_pct"]
            complaints = sec["complaints"]
            reach = sec["reach"]
            
            # Risk calculation logic
            if supplied < 70 or complaints > 15:
                risk_level = "CRITICAL"
                prediction = "High probability of farmer agitation / illegal canal breach"
            elif supplied < 85 or complaints > 8:
                risk_level = "ELEVATED"
                prediction = "Mild dispute risk due to tail-end water deficit"
            else:
                risk_level = "LOW"
                prediction = "Normal operations"
                
            if risk_level != "LOW":
                dispute_risks.append({
                    "section_name": sec["name"],
                    "reach": reach,
                    "supplied_vs_entitled_pct": supplied,
                    "recent_complaints": complaints,
                    "risk_level": risk_level,
                    "prediction": prediction
                })

        # Calculate Gini Coefficient for equity (0 = equal, 1 = maximum inequality)
        supplies = [s["supplied_pct"] for s in canal_sections]
        mean_supply = sum(supplies) / len(supplies)
        diff_sum = sum(abs(a - b) for a in supplies for b in supplies)
        gini_coefficient = round(diff_sum / (2 * len(supplies) * sum(supplies)), 2)

        prompt = (
            f"Dispute Risk Analysis:\n"
            f"Equity Gini Coefficient: {gini_coefficient}\n"
            f"Flagged Conflict Zones: {dispute_risks}\n"
            f"Generate AI Mediation Recommendations for SSNNL Authorities to resolve conflict and restore tail-end equity."
        )
        system_prompt = "You are the Dispute Detection & Mediation AI Agent for Narmada Canal System. Provide fair, legal, and operational solutions."
        
        ai_mediation_plan = generate_granite_response(prompt, system_prompt)

        return {
            "agent": self.agent_name,
            "gini_equity_index": gini_coefficient,
            "equity_status": "EXCELLENT" if gini_coefficient < 0.15 else "NEEDS_CORRECTION" if gini_coefficient < 0.30 else "INEQUITABLE",
            "flagged_disputes_count": len(dispute_risks),
            "dispute_risks": dispute_risks,
            "ai_mediation_plan": ai_mediation_plan
        }

dispute_agent = DisputeDetectionMediationAgent()
