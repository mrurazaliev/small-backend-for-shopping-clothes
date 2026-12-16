import { readFile, writeFile } from 'node:fs/promises';

const productsFile = `${import.meta.dirname}/../data/products.json`;
const ordersFile = `${import.meta.dirname}/../data/orders.json`;

export async function readProducts() {
  return JSON.parse(await readFile(productsFile, 'utf8'));
}

export async function writeProducts(products) {
  await writeFile(productsFile, JSON.stringify(products, null, 2));
}

export async function readOrders() {
  return JSON.parse(await readFile(ordersFile, 'utf8'));
}

export async function writeOrders(orders) {
  await writeFile(ordersFile, JSON.stringify(orders, null, 2));
}
