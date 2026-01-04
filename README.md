# BetterWay - Mini E-Commerce App

A modern, responsive mini e-commerce application built with React and Vite. It features a curated product collection, dynamic search and filtering, and a fully functional shopping cart.

## Features

-   **Product Catalog**: Browse a curated list of products fetched from [FakeStoreAPI](https://fakestoreapi.com/).
-   **Search & Filter**:
    -   Real-time search by product title.
    -   Filter by product category.
    -   Sort by price (Low to High / High to Low).
-   **Shopping Cart**:
    -   Add products to cart with stock checks.
    -   Adjust item quantities.
    -   Remove items.
    -   Persistent cart storage (saved in LocalStorage).
-   **Responsive Design**: Fully responsive layout that looks great on desktop and mobile.
-   **Friendly UI**: Engaging and human-friendly user interface messages.

## Tech Stack

-   **Frontend Framework**: React 19
-   **Build Tool**: Vite
-   **Styling**: CSS Modules with Vanilla CSS (Variables & Responsive Design)
-   **State Management**: React Context API (`CartContext`, `ProductContext`)
-   **API**: [FakeStoreAPI](https://fakestoreapi.com/)

## Getting Started

Follow these steps to set up the project locally.

### Prerequisites

-   Node.js (v16 or higher recommended)
-   npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/SKaran872/Betterway.git
    cd betterway
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

4.  **Open in Browser**
    Navigate to `http://localhost:5173/` (or the URL shown in your terminal).

## Project Structure

```
betterway/
├── src/
│   ├── components/      # UI Components (Header, ProductList, CartSidebar, etc.)
│   ├── context/         # React Contexts (CartContext, ProductContext)
│   ├── services/        # API services
│   ├── App.jsx          # Main App Component
│   ├── main.jsx         # Entry Point
│   └── index.css        # Global Styles & Variables
├── public/              # Static assets
└── package.json         # Project dependencies and scripts
```

## License

This project is licensed under the MIT License.
