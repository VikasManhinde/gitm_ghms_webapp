import { Router } from 'express';
import { prisma } from '../config/prisma.js';
import { logger } from '../config/logger.js';

const router = Router();

router.get('/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      status: 'ok',
      message: 'Backend is running',
      database: {
        status: 'connected',
      },
    });
  } catch (error) {
    logger.error('Database health check failed:', error);

    res.status(503).json({
      status: 'error',
      message: 'Service unavailable',
      database: {
        status: 'disconnected',
      },
    });
  }
});

export default router;
