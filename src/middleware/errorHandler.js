import logger from '../logger.js';

export default function errorHandler(err, req, res, next) {
  const status = err.status ?? 500;

  if (status === 500) {
    logger.error(err);
    return res.status(500).json({ message: 'Internal server error' });
  }

  res.status(status).json({ message: err.message });
}
