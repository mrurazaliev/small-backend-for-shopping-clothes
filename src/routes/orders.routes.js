import { Router } from 'express';
import requireJson from '../middleware/requireJson.js';
import { readProducts, writeProducts, readOrders, writeOrders } from '../store.js';

const router = Router();

const statuses = ['new', 'paid', 'shipped', 'delivered', 'cancelled'];

router.get('/', async (req, res) => {
  res.json(await readOrders());
});

router.get('/:id', async (req, res) => {
  const orders = await readOrders();
  const order = orders.find((o) => o.id === Number(req.params.id));

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  res.json(order);
});

router.post('/', requireJson, async (req, res) => {
  const { customer, items } = req.body;

  if (!customer || !customer.name || !customer.phone) {
    return res.status(400).json({ message: 'customer name and phone are required' });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'items must be a non-empty array' });
  }

  const products = await readProducts();
  const orderItems = [];
  let total = 0;

  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);

    if (!product) {
      return res.status(404).json({ message: 'Product ' + item.productId + ' not found' });
    }
    if (!product.sizes.includes(item.size)) {
      return res.status(400).json({ message: 'Size ' + item.size + ' is not available for ' + product.name });
    }
    if (!Number.isInteger(item.qty) || item.qty < 1) {
      return res.status(400).json({ message: 'qty must be an integer, 1 or more' });
    }
    if (product.stock < item.qty) {
      return res.status(409).json({ message: 'Only ' + product.stock + ' left of ' + product.name });
    }

    product.stock -= item.qty;
    total += product.price * item.qty;
    orderItems.push({ productId: product.id, name: product.name, size: item.size, qty: item.qty, price: product.price });
  }

  const orders = await readOrders();
  const id = orders.length ? Math.max(...orders.map((o) => o.id)) + 1 : 1;
  const order = {
    id,
    customer: { name: customer.name, phone: customer.phone },
    items: orderItems,
    total,
    status: 'new',
  };

  orders.push(order);
  await writeProducts(products);
  await writeOrders(orders);
  res.status(201).json(order);
});

router.patch('/:id/status', requireJson, async (req, res) => {
  const orders = await readOrders();
  const order = orders.find((o) => o.id === Number(req.params.id));

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }
  if (!statuses.includes(req.body.status)) {
    return res.status(400).json({ message: 'status must be one of: ' + statuses.join(', ') });
  }

  order.status = req.body.status;
  await writeOrders(orders);
  res.json(order);
});

export default router;
