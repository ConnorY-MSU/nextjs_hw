'use client';

import { useState } from 'react';

export default function Counter({ step, color }) {
  const [count, setCount] = useState(0);

  function increment() {
    const next = count + step;
    setCount(next > 10 ? 0 : next);
  }

  return (
    <div style={{ margin: '1rem 0' }}>
      <button
        onClick={increment}
        style={{ backgroundColor: color, color: 'white', padding: '0.5rem 1rem', border: 'none', borderRadius: 4, cursor: 'pointer' }}
      >
        +{step}
      </button>
      <span style={{ marginLeft: '1rem' }}>Count: {count}</span>
    </div>
  );
}
