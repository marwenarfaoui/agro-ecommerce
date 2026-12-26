import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product, onAddToCart }) => {
  const categoryIcons = {
    légume: '🥬',
    légumes: '🥬',
    fruits: '🍎',
    céréales: '🌾',
    produits_laitiers: '🥛',
    viandes: '🍗'
  };
  const fallbackIcon = categoryIcons[product.category] || '🌱';

  const handleAddToCart = () => {
    onAddToCart({
      id: product._id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      unit: product.unit,
      quantity: 1
    });
  };

  return (
    <div className="product-card">
      <div className="product-image">
        <div className="image-placeholder" aria-hidden="true">{fallbackIcon}</div>
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            onError={(event) => { event.currentTarget.style.display = 'none'; }}
          />
        ) : null}
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="category">{product.category}</p>
        <p className="description">{product.description}</p>
        <div className="product-footer">
          <div className="price-stock">
            <span className="price">{product.price}€</span>
            <span className="unit">/{product.unit}</span>
            <span className="stock">Stock: {product.stock}</span>
          </div>
          <button 
            className="add-btn"
            onClick={handleAddToCart}
            disabled={product.stock === 0}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
