const express = require('express');
const router = express.Router();
const axios = require('axios');

const FASTAPI_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

// Helper for forwarding to Python FastAPI
async function forwardToAI(endpoint, method = 'POST', data = {}) {
  try {
    const config = {
      method,
      url: `${FASTAPI_URL}${endpoint}`,
      headers: { 'Content-Type': 'application/json' },
      data: method === 'POST' ? data : undefined,
      timeout: 10000
    };
    const response = await axios(config);
    return response.data;
  } catch (err) {
    console.error(`AI Proxy error calling ${endpoint}:`, err.message);
    throw err;
  }
}

// Flow Agent Proxy
router.post('/flow/analyze', async (req, res) => {
  try {
    const data = await forwardToAI('/api/agents/flow/analyze', 'POST', req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({
      agent: "Canal Flow Monitoring Agent (Proxy Fallback)",
      status: "WARNING",
      ai_diagnostic: "AI Service connecting... Analyzing sensor telemetry offline."
    });
  }
});

// Scheduling Agent Proxy
router.post('/schedule/generate', async (req, res) => {
  try {
    const data = await forwardToAI('/api/agents/schedule/generate', 'POST', req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Unable to reach AI Agent Service" });
  }
});

// Alert Agent Proxy
router.post('/alerts/compose', async (req, res) => {
  try {
    const data = await forwardToAI('/api/agents/alerts/compose', 'POST', req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Unable to reach AI Agent Service" });
  }
});

// Dispute Agent Proxy
router.post('/disputes/analyze', async (req, res) => {
  try {
    const data = await forwardToAI('/api/agents/disputes/analyze', 'POST', req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Unable to reach AI Agent Service" });
  }
});

// Dashboard Analytics Proxy
router.get('/dashboard/summary', async (req, res) => {
  try {
    const data = await forwardToAI('/api/agents/dashboard/summary', 'GET');
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Unable to reach AI Agent Service" });
  }
});

// Policy RAG Query Proxy
router.post('/rag/query', async (req, res) => {
  try {
    const data = await forwardToAI('/api/rag/query', 'POST', req.body);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Unable to reach AI Agent Service" });
  }
});

module.exports = router;
