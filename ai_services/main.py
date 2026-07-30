import os
import sys
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any, List, Optional

# Add current directory to path for imports
sys.path.append(os.path.dirname(__file__))

from agents.flow_agent import flow_agent
from agents.scheduling_agent import scheduling_agent
from agents.alert_agent import alert_agent
from agents.dispute_agent import dispute_agent
from agents.dashboard_agent import dashboard_agent
from rag.rag_pipeline import rag_engine

app = FastAPI(
    title="Smart Narmada Canal AI Agent Services",
    description="Agentic AI system powered by IBM watsonx.ai & IBM Granite 4-h Small for equitable water distribution.",
    version="1.0.0"
)

# Enable CORS for React frontend & Node.js backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class TelemetryPayload(BaseModel):
    stations: List[Dict[str, Any]]

class SchedulePayload(BaseModel):
    reservoir_level_m: Optional[float] = 138.5
    weather_forecast: Optional[str] = "Sunny, 34°C"
    regions: Optional[List[Dict[str, Any]]] = None

class AlertPayload(BaseModel):
    farmer_id: Optional[str] = "F-9021"
    farmer_name: Optional[str] = "Ramesh Patel"
    district: Optional[str] = "Kutch / Anjar"
    reach: Optional[str] = "tail"
    crop: Optional[str] = "Wheat"
    scheduled_start: Optional[str] = "20:00 PM Today"
    duration_hrs: Optional[int] = 14

class DisputePayload(BaseModel):
    sections: Optional[List[Dict[str, Any]]] = None

class RagQueryPayload(BaseModel):
    query: str

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "Smart Narmada Canal AI Agent Services",
        "engine": "IBM watsonx.ai (Granite 4-h Small LLM)"
    }

@app.get("/health")
def health_check():
    return {"status": "ok"}

@app.post("/api/agents/flow/analyze")
def analyze_canal_flow(payload: TelemetryPayload):
    try:
        return flow_agent.analyze_telemetry(payload.stations)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/agents/schedule/generate")
def generate_schedule(payload: SchedulePayload):
    try:
        return scheduling_agent.generate_schedule(payload.dict())
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/agents/alerts/compose")
def compose_alert(payload: AlertPayload):
    try:
        return alert_agent.compose_farmer_alerts(payload.dict())
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/agents/disputes/analyze")
def analyze_disputes(payload: DisputePayload):
    try:
        return dispute_agent.analyze_equity_and_disputes(payload.dict() if payload.sections else {})
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/agents/dashboard/summary")
def get_dashboard_summary():
    try:
        return dashboard_agent.generate_dashboard_analytics()
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/rag/query")
def query_policy_rag(payload: RagQueryPayload):
    try:
        return rag_engine.answer_query(payload.query)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
