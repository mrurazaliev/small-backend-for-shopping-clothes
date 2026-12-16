import app from './app.js';
import logger from './logger.js';

const PORT = process.env.PORT ?? 5000;

app.listen(PORT, () => {
  logger.info(`API on http://localhost:${PORT}`);
});
