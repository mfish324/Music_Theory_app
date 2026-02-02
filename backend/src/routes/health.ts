import { Router } from 'express';

const router = Router();

// GET /api/health
router.get('/', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// GET /api/health/ready
router.get('/ready', (req, res) => {
  // Check if required services are available
  const apiKeyConfigured = !!process.env.ANTHROPIC_API_KEY;

  if (apiKeyConfigured) {
    res.json({
      status: 'ready',
      services: {
        anthropic: 'configured',
      },
    });
  } else {
    res.status(503).json({
      status: 'not ready',
      services: {
        anthropic: 'not configured',
      },
    });
  }
});

export default router;
