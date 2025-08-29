import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ProductCatalog.css';

function ProductCatalog() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((response) => response.json())
      .then((data) => setProducts(data.slice(0, 3))) // Limit to 3 products
      .catch((error) => console.error('Error fetching products:', error));
  }, []);

  return (
    <div className="catalog">
      <h1>Product Catalog</h1>
      <p>Discover amazing products</p>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p>{product.category}</p>
            <p>{product.description.substring(0, 50)}...</p>
            <div className="price">
              ${product.price.toFixed(2)}{' '}
              <span className="discount">
                {Math.floor(Math.random() * 20)}% OFF
              </span>
            </div>
            <Link to={`/product/${product.id}`} className="view-details">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductCatalog;