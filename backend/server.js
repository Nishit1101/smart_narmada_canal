const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
const telemetryRoutes = require('./routes/telemetry');
const scheduleRoutes = require('./routes/schedule');
const alertsRoutes = require('./routes/alerts');
const disputesRoutes = require('./routes/disputes');
const aiRoutes = require('./routes/ai');

app.use('/api/telemetry', telemetryRoutes);
app.use('/api/schedule', scheduleRoutes);
app.use('/api/alerts', alertsRoutes);
app.use('/api/disputes', disputesRoutes);
app.use('/api/ai', aiRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'Smart Narmada Canal Node.js Backend API',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` Smart Narmada Canal Express Backend Server Running`);
  console.log(` URL: http://localhost:${PORT}`);
  console.log(` AI Service Target: ${process.env.AI_SERVICE_URL || 'http://localhost:8000'}`);
  console.log(`=======================================================`);
});
