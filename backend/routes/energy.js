const express = require('express');
const router = express.Router();

const sampleState = {
  systemStatus: 'Autonomous mode',
  confidence: 94,
  activeSafeguards: 3,
  demandMw: 182,
  solarSharePercent: 64,
  batteryReservePercent: 78,
  gridImportMw: 18,
  telemetry: [
    { title: 'Peak demand', value: '182 MW', delta: '-8% vs forecast', status: 'good' },
    { title: 'Solar contribution', value: '64%', delta: 'High irradiance window', status: 'good' },
    { title: 'Battery reserve', value: '78%', delta: 'Sufficient for evening peak', status: 'warning' },
    { title: 'Grid import', value: '18 MW', delta: 'Optimized tariff window', status: 'good' },
  ],
  decisions: [
    { id: 'd1', step: 'Forecast ingestion', status: 'completed', detail: 'Weather and load models synchronized', confidence: 95, timestamp: '14:05' },
    { id: 'd2', step: 'Battery dispatch', status: 'in-progress', detail: 'Discharging reserve to cover evening demand', confidence: 91, timestamp: '14:10' },
    { id: 'd3', step: 'Grid fallback', status: 'pending', detail: 'Prepared to import if reserve drops below 60%', confidence: 88, timestamp: '14:15' },
  ],
  workflow: {
    title: 'Dispatch workflow',
    description: 'The agent evaluates forecast, demand, and price signals before issuing control actions.',
    steps: [
      { title: 'Collect telemetry', detail: 'Reads smart meter, inverter, and weather data.' },
      { title: 'Optimize plan', detail: 'Balances solar, batteries, and grid imports.' },
      { title: 'Execute and audit', detail: 'Applies actions and logs the outcome for review.' },
    ],
  },
};

router.get('/state', (_req, res) => {
  res.json(sampleState);
});

router.post('/decision', (_req, res) => {
  res.json({
    ...sampleState,
    confidence: Math.min(99, sampleState.confidence + 1),
    decisions: [
      ...sampleState.decisions.slice(0, 1),
      {
        ...sampleState.decisions[1],
        status: 'completed',
        detail: 'Battery dispatch completed successfully',
      },
      {
        ...sampleState.decisions[2],
        status: 'in-progress',
        detail: 'Grid fallback prepared for the next threshold',
      },
    ],
  });
});

module.exports = router;
