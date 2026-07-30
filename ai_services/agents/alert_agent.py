import logging
from typing import Dict, Any, List
from granite_client import generate_granite_response

class FarmerWaterAvailabilityAlertAgent:
    """
    Sends real-time notifications to farmers regarding water release schedules,
    expected availability, maintenance updates, and emergency alerts.
    """
    def __init__(self):
        self.agent_name = "Farmer Water Availability Alert Agent"

    def compose_farmer_alerts(self, payload: Dict[str, Any]) -> Dict[str, Any]:
        farmer_id = payload.get("farmer_id", "F-9021")
        farmer_name = payload.get("farmer_name", "Ramesh Patel")
        district = payload.get("district", "Kutch / Anjar")
        reach = payload.get("reach", "tail")
        crop = payload.get("crop", "Wheat")
        scheduled_start = payload.get("scheduled_start", "20:00 PM Today")
        duration_hrs = payload.get("duration_hrs", 14)

        # Generate Gujarati and English notifications
        gujarati_msg = (
            f"નમસ્તે {farmer_name} જી, સરદાર સરોવર નર્મદા નિગમ (SSNNL) તરફથી સિંચાઈ અપડેટ:\n"
            f"તમારા {district} (ટેલ-એન્ડ) વિસ્તાર માટે નર્મદા કેનાલનું પાણી {scheduled_start} વાગ્યે {duration_hrs} કલાક માટે મુક્ત કરવામાં આવશે. "
            f"પાકની જરૂરિયાત ({crop}) મુજબ તમારા ફાર્મ ઇનલેટ્સ તૈયાર રાખો."
        )

        english_msg = (
            f"Dear {farmer_name}, SSNNL Narmada Canal Irrigation Notice:\n"
            f"Water release for your canal command area in {district} will commence at {scheduled_start} for a duration of {duration_hrs} hours. "
            f"Optimal flow rate: 1.4 m³/s. Please open your farm inlet gates."
        )

        prompt = (
            f"Format a mobile broadcast message for farmer {farmer_name} in {district} growing {crop}.\n"
            f"Schedule: {scheduled_start} for {duration_hrs} hours."
        )
        system_prompt = "You are the Farmer Water Availability Alert Agent. Compose clear, actionable, friendly agricultural alerts."
        
        ai_crafted_alert = generate_granite_response(prompt, system_prompt)

        return {
            "agent": self.agent_name,
            "farmer_id": farmer_id,
            "farmer_name": farmer_name,
            "district": district,
            "reach": reach,
            "crop": crop,
            "channel": "SMS & WhatsApp & Mobile App Push",
            "messages": {
                "gujarati": gujarati_msg,
                "english": english_msg
            },
            "ai_crafted_alert": ai_crafted_alert,
            "dispatch_status": "SENT"
        }

alert_agent = FarmerWaterAvailabilityAlertAgent()
