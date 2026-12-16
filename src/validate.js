import { httpError } from './httpError.js';

export const CATEGORIES = ['t-shirts', 'hoodies', 'jeans', 'jackets', 'shoes', 'accessories'];

export function validateProduct(body = {}, { partial = false } = {}) {
  const out = {};
  const has = (key) => body[key] !== undefined;
  const need = (key) => {
    if (!partial && !has(key)) throw httpError(400, `${key} is required`);
    return has(key);
  };

  if (need('name')) {
    if (typeof body.name !== 'string' || !body.name.trim()) throw httpError(400, 'name must be a non-empty string');
    out.name = body.name.trim();
  }
  if (need('category')) {
    if (!CATEGORIES.includes(body.category)) throw httpError(400, `category must be one of: ${CATEGORIES.join(', ')}`);
    out.category = body.category;
  }
  if (need('price')) {
    if (typeof body.price !== 'number' || !(body.price > 0)) throw httpError(400, 'price must be a number greater than 0');
    out.price = body.price;
  }
  if (need('sizes')) {
    const ok = Array.isArray(body.sizes) && body.sizes.length > 0 && body.sizes.every((s) => typeof s === 'string' && s.trim());
    if (!ok) throw httpError(400, 'sizes must be a non-empty array of strings');
    out.sizes = body.sizes.map((s) => s.trim());
  }
  if (need('stock')) {
    if (!Number.isInteger(body.stock) || body.stock < 0) throw httpError(400, 'stock must be an integer, 0 or more');
    out.stock = body.stock;
  }
  if (has('image')) {
    if (typeof body.image !== 'string') throw httpError(400, 'image must be a string');
    out.image = body.image;
  }
  if (partial && Object.keys(out).length === 0) throw httpError(400, 'Send at least one field to update');
  return out;
}
