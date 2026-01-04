import React, { useState } from 'react';
import Header from './Header';
import CartSidebar from './CartSidebar';

const Layout = ({ children }) => {
    const [isCartOpen, setIsCartOpen] = useState(false);

    return (
        <>
            <Header onCartClick={() => setIsCartOpen(true)} />
            <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
            <main>
                <div className="container" style={{ paddingTop: '2rem' }}>
                    {children}
                </div>
            </main>
        </>
    );
};

export default Layout;
