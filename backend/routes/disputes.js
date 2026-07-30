const express = require('express');
const router = express.Router();

let activeDisputes = [
  {
    id: "DSP-104",
    location: "Morbi Sub-Branch (Ch. 365.2)",
    complainant_group: "Kutch & Morbi Tail-End Farmers Union",
    accused_group: "Vadodara Head-Reach Sugarcane Cultivators",
    issue: "Head-reach nocturnal pump extraction causing 38% deficit at Kutch tail-end",
    risk_level: "HIGH",
    gini_index: 0.38,
    status: "MEDIATION_PENDING"
  }
];

router.get('/', (req, res) => {
  res.json({
    active_disputes: activeDisputes,
    equity_gini_score: 0.28,
    equity_status: "FAIR"
  });
});

router.post('/resolve', (req, res) => {
  const { dispute_id, resolution_action } = req.body;
  const dispute = activeDisputes.find(d => d.id === dispute_id);
  if (dispute) {
    dispute.status = "RESOLVED";
    dispute.resolution = resolution_action;
  }
  res.json({ message: "Dispute marked as resolved", dispute });
});

module.exports = router;
