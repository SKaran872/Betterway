import React from 'react';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
    const { addToCart, cart } = useCart();

    const cartItem = cart.find(item => item.id === product.id);
    const currentQty = cartItem ? cartItem.quantity : 0;

    // Check local stock or API status mock
    const isOutOfStock = product.stock === 0 || product.availabilityStatus === 'Out of Stock';
    const isFullyInCart = currentQty >= product.stock;

    const handleAdd = () => {
        addToCart(product);
    };

    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                <img loading="lazy" src={product.thumbnail} alt={product.title} className={styles.image} />
                {isOutOfStock && <span className={`${styles.badge} ${styles.outOfStock}`}>Out of Stock</span>}
                {!isOutOfStock && product.stock < 5 && <span className={`${styles.badge} ${styles.lowStock}`}>Low Stock</span>}
            </div>

            <div className={styles.content}>
                <div className={styles.category}>{product.category}</div>
                <h3 className={styles.title} title={product.title}>{product.title}</h3>

                <div className={styles.footer}>
                    <span className={styles.price}>${product.price}</span>
                    <button
                        className={styles.addBtn}
                        onClick={handleAdd}
                        disabled={isOutOfStock || isFullyInCart}
                    >
                        {isOutOfStock ? 'Sold Out' : isFullyInCart ? 'Max limit' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
