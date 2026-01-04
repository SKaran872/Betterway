import React from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from './ProductCard';
import styles from './ProductList.module.css';

const ProductList = () => {
    const { products, loading, error } = useProducts();

    if (loading) {
        return (
            <div className={styles.loadingState}>
                <div className={styles.spinner}></div>
                <p>Curating the best products for you...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.errorState}>
                <p>Oops! {error}</p>
                <button onClick={() => window.location.reload()} className="btn btn-primary">Let's Try Again</button>
            </div>
        );
    }

    if (products.length === 0) {
        return (
            <div className={styles.emptyState}>
                <h3>Hmm, no matches found.</h3>
                <p>Try adjusting your search or filters to find what you love.</p>
            </div>
        );
    }

    return (
        <div className={styles.grid}>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
};

export default ProductList;
