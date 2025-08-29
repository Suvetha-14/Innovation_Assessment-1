import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => setProduct(data))
      .catch((error) => console.error('Error fetching product:', error));
  }, [id]);

  if (!product) return <div>Loading...</div>;

  return (
    <div className="product-detail">
      <div className="detail-container">
        <img src={product.image} alt={product.title} className="detail-image" />
        <div className="detail-info">
          <h1>{product.title}</h1>
          <p>{product.category}</p>
          <div className="rating">★★★★☆ ({Math.random() * 5})</div>
          <p>{product.description}</p>
          <div className="price">
            ${product.price.toFixed(2)}{' '}
            <span className="discount">{Math.floor(Math.random() * 20)}% OFF</span>
          </div>
          <div className="product-details-section">
            <p>
              <strong>Category:</strong> {product.category}
            </p>
            <p>
              <strong>Stock:</strong>{' '}
              {Math.floor(Math.random() * 100) + 1} available
            </p>
            <p>
              <strong>SKU:</strong>{' '}
              {`BEA-${product.category
                .split(' ')
                .map((w) => w[0])
                .join('')}-${String(id).padStart(3, '0')}`}
            </p>
            <p>
              <strong>Weight:</strong>{' '}
              {Math.floor(Math.random() * 10) + 1}g
            </p>
          </div>
          <div className="tags">
            <strong>Tags</strong>
            <span className="tag">{product.category}</span>
            <span className="tag">{product.category.split(' ')[0]}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;