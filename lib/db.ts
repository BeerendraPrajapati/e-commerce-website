import fs from 'fs';
import path from 'path';
import { promisify } from 'util';
const readFile = promisify(fs.readFile);
const writeFile = promisify(fs.writeFile);
const DATA_PATH = path.join(process.cwd(), 'data', 'products.json');
export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  inventory: number;
  lastUpdated: string;
};
export async function readProducts(): Promise<Product[]> {
  const raw = await readFile(DATA_PATH, 'utf-8');
  return JSON.parse(raw) as Product[];
}
export async function writeProducts(products: Product[]) {
  await writeFile(DATA_PATH, JSON.stringify(products, null, 2), 'utf-8');
}
export async function findBySlug(slug: string) {
  const products = await readProducts();
  return products.find((p) => p.slug === slug);
}
export async function findById(id: string) {
  const products = await readProducts();
  return products.find((p) => p.id === id);
}