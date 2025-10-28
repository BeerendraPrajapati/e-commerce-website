import { NextResponse } from 'next/server';
import { findBySlug } from '../../../../../lib/db';
export async function GET(req: Request, { params }: { params: { slug: string } }) {
  const p = await findBySlug(params.slug);
  if (!p) return new NextResponse('Not found', { status: 404 });
  return NextResponse.json(p);
}