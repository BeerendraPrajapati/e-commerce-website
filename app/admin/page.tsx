'use client';
import { useEffect, useState } from 'react';
type ProductForm = {
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  inventory: number;
};
export default function Admin() {
  const [products, setProducts] = useState<any[]>([]);
  const [form, setForm] = useState<ProductForm>({ name: '', slug: '', description: '', price: 0, category: '', inventory: 0});
  const [adminKey, setAdminKey] = useState('');
  useEffect(() => { fetchProducts() }, []);
  async function fetchProducts() {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  }
  function updateField(k: keyof ProductForm, v: any) {
    setForm(prev => ({ ...prev, [k]: v }));
  }
  async function handleAdd(e: any) {
    e.preventDefault();
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
      body: JSON.stringify(form)
    });
    if (res.ok) { setForm({name:'',slug:'',description:'',price:0,category:'',inventory:0}); fetchProducts(); }
    else alert('Error: ' + (await res.text()));
  }
  async function handleUpdate(id: string) {
    const price = prompt('New price');
    const inv = prompt('New inventory');
    if (!price || !inv) return;
    const res = await fetch('/api/products/' + id, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'x-admin-key': adminKey },
      body: JSON.stringify({ price: Number(price), inventory: Number(inv) })
    });
    if (res.ok) fetchProducts(); else alert('Update failed');
  }
  return (
    <div>
      <h1>Admin Panel (CSR)</h1>
      <div>
        <label>Admin Key: <input value={adminKey} onChange={e => setAdminKey(e.target.value)} /></label>
      </div>
      <form onSubmit={handleAdd} style={{ marginTop: 12 }}>
        <h3>Add product</h3>
        <div><input placeholder="name" value={form.name} onChange={e=>updateField('name', e.target.value)} /></div>
        <div><input placeholder="slug" value={form.slug} onChange={e=>updateField('slug', e.target.value)} /></div>
        <div><input placeholder="description" value={form.description} onChange={e=>updateField('description', e.target.value)} /></div>
        <div><input placeholder="category" value={form.category} onChange={e=>updateField('category', e.target.value)} /></div>
        <div><input type="number" placeholder="price" value={form.price} onChange={e=>updateField('price', Number(e.target.value))} /></div>
        <div><input type="number" placeholder="inventory" value={form.inventory} onChange={e=>updateField('inventory', Number(e.target.value))} /></div>
        <button type="submit">Add</button>
      </form>
      <h3 style={{ marginTop: 20 }}>Existing products</h3>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} — {p.inventory} — ₹{p.price} {' '}
            <button onClick={()=>handleUpdate(p.id)}>Edit</button>
          </li>
        ))}
      </ul>
    </div>
  );
}