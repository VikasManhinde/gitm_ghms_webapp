import { logger } from '../config/logger.js';

export default function notFound(_req, res) {
  logger.warn('Route not found');
  res.status(404).json({
    status: 'error',
    message: 'API endpoint not found',
  });
}
