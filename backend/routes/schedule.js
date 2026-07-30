const express = require('express');
const router = express.Router();

let activeSchedules = [
  {
    id: "SCH-901",
    region: "Kutch Branch Tail-End",
    reach: "tail",
    flow_m3s: 36.5,
    release_start: "20:00 PM Today",
    duration_hrs: 14,
    status: "SCHEDULED",
    equity_tier: "PRIORITY_TAIL"
  },
  {
    id: "SCH-902",
    region: "Saurashtra Branch Mid-Reach",
    reach: "mid",
    flow_m3s: 78.0,
    release_start: "06:00 AM Tomorrow",
    duration_hrs: 12,
    status: "SCHEDULED",
    equity_tier: "STANDARD"
  },
  {
    id: "SCH-903",
    region: "Vadodara Head-Reach",
    reach: "head",
    flow_m3s: 22.0,
    release_start: "12:00 PM Tomorrow",
    duration_hrs: 6,
    status: "RATIONED",
    equity_tier: "WARABANDI_RESTRICTED"
  }
];

router.get('/', (req, res) => {
  res.json({
    active_schedules: activeSchedules,
    last_optimized: new Date().toISOString()
  });
});

router.post('/override', (req, res) => {
  const { schedule_id, new_flow_m3s, duration_hrs } = req.body;
  const sched = activeSchedules.find(s => s.id === schedule_id);
  if (sched) {
    sched.flow_m3s = new_flow_m3s;
    sched.duration_hrs = duration_hrs;
    sched.status = "MANUALLY_ADJUSTED";
  }
  res.json({ message: "Schedule updated", schedule: sched });
});

module.exports = router;
