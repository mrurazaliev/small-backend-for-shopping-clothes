import { Router } from 'express';
import requireJson from '../middleware/requireJson.js';
import { readProducts, writeProducts } from '../store.js';

const router = Router();

const categories = ['t-shirts', 'hoodies', 'jeans', 'jackets', 'shoes', 'accessories'];

router.get('/', async (req, res) => {
  const { category, q, minPrice, maxPrice, sort } = req.query;
  let products = await readProducts();

  if (category) {
    products = products.filter((p) => p.category === category);
  }
  if (q) {
    products = products.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
  }
  if (minPrice) {
    products = products.filter((p) => p.price >= Number(minPrice));
  }
  if (maxPrice) {
    products = products.filter((p) => p.price <= Number(maxPrice));
  }
  if (sort === 'price_asc') {
    products.sort((a, b) => a.price - b.price);
  }
  if (sort === 'price_desc') {
    products.sort((a, b) => b.price - a.price);
  }

  res.json(products);
});

router.get('/:id', async (req, res) => {
  const products = await readProducts();
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  res.json(product);
});

router.post('/', requireJson, async (req, res) => {
  const { name, category, price, sizes, stock, image } = req.body;

  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ message: 'name is required' });
  }
  if (!categories.includes(category)) {
    return res.status(400).json({ message: 'category must be one of: ' + categories.join(', ') });
  }
  if (typeof price !== 'number' || price <= 0) {
    return res.status(400).json({ message: 'price must be a number greater than 0' });
  }
  if (!Array.isArray(sizes) || sizes.length === 0) {
    return res.status(400).json({ message: 'sizes must be a non-empty array' });
  }
  if (!Number.isInteger(stock) || stock < 0) {
    return res.status(400).json({ message: 'stock must be an integer, 0 or more' });
  }

  const products = await readProducts();
  const id = products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1;
  const product = { id, name: name.trim(), category, price, sizes, stock, image: image ?? '' };

  products.push(product);
  await writeProducts(products);
  res.status(201).json(product);
});

router.put('/:id', requireJson, async (req, res) => {
  const { name, category, price, sizes, stock, image } = req.body;

  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ message: 'name is required' });
  }
  if (!categories.includes(category)) {
    return res.status(400).json({ message: 'category must be one of: ' + categories.join(', ') });
  }
  if (typeof price !== 'number' || price <= 0) {
    return res.status(400).json({ message: 'price must be a number greater than 0' });
  }
  if (!Array.isArray(sizes) || sizes.length === 0) {
    return res.status(400).json({ message: 'sizes must be a non-empty array' });
  }
  if (!Number.isInteger(stock) || stock < 0) {
    return res.status(400).json({ message: 'stock must be an integer, 0 or more' });
  }

  const products = await readProducts();
  const index = products.findIndex((p) => p.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  products[index] = { id: products[index].id, name: name.trim(), category, price, sizes, stock, image: image ?? '' };
  await writeProducts(products);
  res.json(products[index]);
});

router.delete('/:id', async (req, res) => {
  const products = await readProducts();
  const index = products.findIndex((p) => p.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  products.splice(index, 1);
  await writeProducts(products);
  res.status(204).end();
});

export default router;
