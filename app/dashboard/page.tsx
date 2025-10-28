import { readProducts, Product } from '../../lib/db';
export const dynamic = 'force-dynamic';
export default async function Dashboard() {
  const products: Product[] = await readProducts();
  const total = products.length;
  const lowStock = products.filter(p => p.inventory > 0 && p.inventory <= 5).length;
  return (
    <div>
      <h1>Inventory Dashboard (SSR)</h1>
      <div>Total products: {total}</div>
      <div>Low stock products (≤5): {lowStock}</div>
      <table style={{ marginTop: 20, width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>Name</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>Inventory</th>
            <th style={{ textAlign: 'left', borderBottom: '1px solid #ddd' }}>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.inventory}</td>
              <td>{p.lastUpdated}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}