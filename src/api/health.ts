import { Router, Request, Response } from 'express';
import { logger } from '@/utils/logger';

const router = Router();

// Health check endpoint
router.get('/', (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'Aylia Backend is healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env['NODE_ENV'] || 'development',
  });
});

// Detailed health check
router.get('/detailed', (req: Request, res: Response) => {
  const healthCheck = {
    success: true,
    message: 'Detailed health check',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env['NODE_ENV'] || 'development',
    memory: process.memoryUsage(),
    cpu: process.cpuUsage(),
    version: process.version,
    platform: process.platform,
  };

  logger.info('Health check requested', { ip: req.ip });
  res.json(healthCheck);
});

export default router;
