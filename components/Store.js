'use client';

import { useEffect, useState } from 'react';

export default function Store() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(setProducts)
      .catch((e) => setError('Could not load products: ' + e.message));
  }, []);

  const shown = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search products by title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: '0.5rem', width: '20rem', maxWidth: '100%' }}
      />
      {error && <p>{error}</p>}
      <table style={{ marginTop: '1rem', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={cell}>Title</th>
            <th style={cell}>Image</th>
            <th style={cell}>Price</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((p) => (
            <tr key={p.id}>
              <td style={cell}>{p.title}</td>
              <td style={cell}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.title} height={80} />
              </td>
              <td style={cell}>${p.price.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!error && products.length > 0 && shown.length === 0 && <p>No matching products.</p>}
    </div>
  );
}

const cell = { border: '1px solid #999', padding: '0.5rem', textAlign: 'left' };
