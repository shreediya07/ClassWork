import { useEffect, useState } from 'react';
import ProductCard from './component/Productcard.jsx';
import './App.css';

function App() {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('https://dummyjson.com/products/category/skin-care')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to fetch product data');
                }
                return response.json();
            })
            .then((data) => {
                setProduct(data.products[0]);
                setLoading(false);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });
    }, []);

    return (
        <div className="app">
            <h1>Skincare Product Details</h1>

            <p className="subtitle">
                Explore our skincare product information.
            </p>

            {loading && <p>Loading product details...</p>}

            {error && <p>{error}</p>}

            {product && <ProductCard product={product} />}
        </div>
    );
}

export default App;
