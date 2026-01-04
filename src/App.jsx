import React from 'react';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';
import Layout from './components/Layout';
import FilterBar from './components/FilterBar';
import ProductList from './components/ProductList';

function App() {
  return (
    <CartProvider>
      <ProductProvider>
        <Layout>
          <div style={{ marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Our Collection</h1>
            <p style={{ color: 'var(--color-text-muted)' }}>Curated premium products just for you.</p>
          </div>
          <FilterBar />
          <ProductList />
        </Layout>
      </ProductProvider>
    </CartProvider>
  );
}

export default App;
