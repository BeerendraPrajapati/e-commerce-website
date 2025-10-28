import { NextResponse } from 'next/server';
import { readProducts, writeProducts } from '../../../lib/db';
import { v4 as uuidv4 } from 'uuid';
export async function GET() {
  const products = await readProducts();
  return NextResponse.json(products);
}
export async function POST(req: Request) {
  const adminKey = req.headers.get('x-admin-key');
  if (!adminKey || adminKey !== process.env.NEXT_ADMIN_KEY) return new NextResponse('Unauthorized', { status: 401 });
  const body = await req.json();
  const products = await readProducts();
  const newProd = {
    id: uuidv4(),
    name: body.name,
    slug: body.slug,
    description: body.description,
    price: body.price,
    category: body.category,
    inventory: body.inventory,
    lastUpdated: new Date().toISOString()
  };
  products.push(newProd);
  await writeProducts(products);
  return NextResponse.json(newProd);
}