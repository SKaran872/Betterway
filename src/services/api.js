
const BASE_URL = 'https://fakestoreapi.com/products';

/**
 * Fetches all products from the API.
 * Maps the raw API data to match the application's expected structure (e.g., `image` -> `thumbnail`).
 * @returns {Promise<Array>} Array of product objects.
 */
export const getProducts = async () => {
    try {
        const response = await fetch(BASE_URL);
        if (!response.ok) {
            throw new Error(`Failed to fetch products. Status: ${response.status}`);
        }
        const data = await response.json();
        // Transform data to match existing component expectations
        return data.map(product => ({
            ...product,
            thumbnail: product.image, // Map image to thumbnail key for consistency
            stock: product.rating?.count || 50, // Use rating count as a proxy for stock since API misses it
            availabilityStatus: 'In Stock'
        }));
    } catch (error) {
        console.error("Oops! Something went wrong fetching the products:", error);
        throw error;
    }
};

/**
 * Searches for products by title.
 * Since the API lacks a search endpoint, this performs a client-side filter on the full list.
 * @param {string} query - The search term.
 * @returns {Promise<Array>} Filtered array of products.
 */
export const searchProducts = async (query) => {
    try {
        const products = await getProducts();
        // Simple case-insensitive search
        return products.filter(p =>
            p.title.toLowerCase().includes(query.toLowerCase())
        );
    } catch (error) {
        console.error("Trouble searching for products:", error);
        throw error;
    }
};

/**
 * Fetches all product categories.
 * @returns {Promise<Array>} Array of category names.
 */
export const getCategories = async () => {
    try {
        const response = await fetch(`${BASE_URL}/categories`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Failed to load categories:", error);
        throw error;
    }
}
