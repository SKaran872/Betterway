import React from 'react';
import { useCart } from '../context/CartContext';
import styles from './Header.module.css';

const Header = ({ onCartClick }) => {
    const { totalQuantity } = useCart();

    return (
        <header className={styles.header}>
            <div className={`container ${styles.container}`}>
                <div className={styles.logo}>
                    Minimal<span>Shop</span>
                </div>
                <button className={styles.cartBtn} onClick={onCartClick} aria-label="Open Cart">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    {totalQuantity > 0 && (
                        <span className={styles.badge}>{totalQuantity}</span>
                    )}
                </button>
            </div>
        </header>
    );
};

export default Header;
