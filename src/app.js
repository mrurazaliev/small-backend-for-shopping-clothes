import express from 'express';
import cors from 'cors';
import httpLogger from './middleware/httpLogger.js';
import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';
import productsRouter from './routes/products.routes.js';
import ordersRouter from './routes/orders.routes.js';

const app = express();

app.use(httpLogger);
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
