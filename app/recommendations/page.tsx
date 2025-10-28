import { readProducts } from '../../lib/db';
export default async function Recommendations() {
  const products = await readProducts();
  const recommended = products.slice(0,3);
  return (
    <div>
      <h1>Recommendations (Server Component)</h1>
      <ul>
        {recommended.map(p => (
          <li key={p.id} style={{ marginBottom: 12 }}>
            <strong>{p.name}</strong> — ₹{p.price}
            <div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}