import { findBySlug, Product } from '../../../lib/db';
import { notFound } from 'next/navigation';
export const revalidate = 60;
export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product: Product | undefined = await findBySlug(params.slug);
  if (!product) return notFound();
  return (
    <div>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <div>Price: ₹{product.price}</div>
      <div>Inventory: {product.inventory}</div>
      <div>Last updated: {product.lastUpdated}</div>
    </div>
  );
}
export async function generateStaticParams() {
  const products = await (await import('../../../data/products.json')).default;
  return products.map((p: Product) => ({ slug: p.slug }));
}