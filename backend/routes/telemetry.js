const express = require('express');
const router = express.Router();
const canalData = require('../data/canal_data.json');

// Memory cache of stations for live updates
let currentStations = [...canalData.stations];

// GET /api/telemetry - All canal stations telemetry
router.get('/', (req, res) => {
  // Simulate subtle real-time IoT fluctuations (+/- 0.05 m3/s)
  currentStations = currentStations.map(station => {
    const jitter = (Math.random() - 0.5) * 0.4;
    return {
      ...station,
      flow_rate_m3s: Math.max(0, Number((station.flow_rate_m3s + jitter).toFixed(1)))
    };
  });
  
  res.json({
    timestamp: new Date().toISOString(),
    reservoir: canalData.reservoir,
    stations: currentStations
  });
});

// POST /api/telemetry/gate - Control canal radial gate opening
router.post('/gate', (req, res) => {
  const { station_id, gate_opening_pct } = req.body;
  const station = currentStations.find(s => s.id === station_id);
  if (!station) {
    return res.status(404).json({ error: 'Station not found' });
  }
  
  station.gate_opening_pct = gate_opening_pct;
  station.flow_rate_m3s = Number((station.expected_flow_m3s * (gate_opening_pct / 100)).toFixed(1));
  station.status = gate_opening_pct > 80 ? 'NORMAL' : 'RESTRICTED';

  res.json({
    message: `Gate position updated for ${station.name}`,
    station
  });
});

module.exports = router;
