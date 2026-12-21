import { env } from '../config/env.js';
import { logger } from '../config/logger.js';

export default function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  logger.error(`${statusCode} - ${message} - ${err.stack || ''}`);

  const response = {
    status: 'error',
    message,
  };

  if (env.NODE_ENV !== 'production') {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
}
