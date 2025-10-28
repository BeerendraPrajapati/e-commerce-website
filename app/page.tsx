import Link from 'next/link';
import { readProducts, Product } from '../lib/db';
export default async function Home() {
  const products: Product[] = await readProducts();
  return (
    <div>
      <h1>Product Catalog (SSG)</h1>
      <p>Search and filter happen client-side.</p>
      <div>
        <input id="search" placeholder="Search by name..." />
      </div>
      <ul id="product-list">
        {products.map((p) => (
          <li key={p.id} style={{ margin: '1rem 0' }}>
            <Link href={`/products/${p.slug}`}>
              <strong>{p.name}</strong>
            </Link>
            <div>₹{p.price} — {p.category}</div>
          </li>
        ))}
      </ul>
      <script dangerouslySetInnerHTML={{ __html: `
        const input = document.getElementById('search');
        const list = document.getElementById('product-list');
        input.addEventListener('input', function() {
          const q = this.value.toLowerCase();
          Array.from(list.children).forEach(li => {
            const text = li.innerText.toLowerCase();
            li.style.display = text.includes(q) ? '' : 'none';
          });
        });
      ` }} />
    </div>
  );
}