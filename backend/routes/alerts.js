const express = require('express');
const router = express.Router();
const canalData = require('../data/canal_data.json');

let notificationLogs = [
  {
    id: "NOTIF-5501",
    farmer: "Ramesh Patel",
    district: "Kutch / Anjar",
    type: "WATER_RELEASE_NOTICE",
    message_en: "Water release for Kutch Branch starts 20:00 hrs today for 14 hrs. Prepare irrigation inlets.",
    message_gu: "નર્મદા કેનાલ અપડેટ: કચ્છ શાખા માટે પાણી છોડવાનો સમય આજે રાત્રે 8:00 વાગ્યે શરૂ થશે.",
    sent_at: new Date(Date.now() - 3600000).toISOString(),
    status: "DELIVERED"
  }
];

router.get('/farmers', (req, res) => {
  res.json({ farmers: canalData.farmers });
});

router.get('/logs', (req, res) => {
  res.json({ logs: notificationLogs });
});

router.post('/send', (req, res) => {
  const { farmer_name, district, message_en, message_gu } = req.body;
  const newNotif = {
    id: `NOTIF-${Math.floor(1000 + Math.random() * 9000)}`,
    farmer: farmer_name || "All Regional Farmers",
    district: district || "Gujarat Canal Network",
    type: "BROADCAST",
    message_en,
    message_gu,
    sent_at: new Date().toISOString(),
    status: "DISPATCHED"
  };
  notificationLogs.unshift(newNotif);
  res.json({ message: "Notification broadcast dispatched successfully", notification: newNotif });
});

module.exports = router;
