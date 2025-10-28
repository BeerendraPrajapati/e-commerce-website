import { NextResponse } from 'next/server';
import { readProducts, writeProducts } from '../../../../lib/db';
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const adminKey = req.headers.get('x-admin-key');
  if (!adminKey || adminKey !== process.env.NEXT_ADMIN_KEY) return new NextResponse('Unauthorized', { status: 401 });
  const body = await req.json();
  const products = await readProducts();
  const idx = products.findIndex(p => p.id === params.id);
  if (idx === -1) return new NextResponse('Not found', { status: 404 });
  products[idx] = { ...products[idx], ...body, lastUpdated: new Date().toISOString() };
  await writeProducts(products);
  return NextResponse.json(products[idx]);
}