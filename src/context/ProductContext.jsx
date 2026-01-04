import React, { createContext, useContext, useState, useEffect } from 'react';
import { getProducts, getCategories, searchProducts } from '../services/api';

const ProductContext = createContext();

export const useProducts = () => useContext(ProductContext);

export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filter & Sort State
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [sortOrder, setSortOrder] = useState(''); // 'asc', 'desc', or ''

    // Initial Data Fetching
    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                setLoading(true);
                // Fetch products and categories in parallel for better performance
                const [productsData, categoriesData] = await Promise.all([
                    getProducts(),
                    getCategories()
                ]);
                setProducts(productsData);
                setFilteredProducts(productsData);
                setCategories(categoriesData);
            } catch (err) {
                setError('Failed to load products. Please try again later.');
            } finally {
                setLoading(false);
            }
        };
        fetchInitialData();
    }, []);

    // Filter & Sort Logic
    useEffect(() => {
        let result = [...products];

        // Search
        if (searchQuery) {
            result = result.filter(p =>
                p.title.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Category
        if (selectedCategory) {
            result = result.filter(p => p.category === selectedCategory);
        }

        // Sort
        if (sortOrder === 'asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortOrder === 'desc') {
            result.sort((a, b) => b.price - a.price);
        }

        setFilteredProducts(result);
    }, [products, searchQuery, selectedCategory, sortOrder]);

    return (
        <ProductContext.Provider
            value={{
                products: filteredProducts,
                categories,
                loading,
                error,
                searchQuery,
                setSearchQuery,
                selectedCategory,
                setSelectedCategory,
                sortOrder,
                setSortOrder
            }}
        >
            {children}
        </ProductContext.Provider>
    );
};
