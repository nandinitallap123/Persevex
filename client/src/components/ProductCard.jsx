
function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">

      {/* Product Image */}
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
      </div>

      {/* Product Details */}
      <div className="product-info">

        <span className="product-badge">
          Handmade
        </span>

        <h3 className="product-name">
          {product.name}
        </h3>

        <p className="product-description">
          {product.description}
        </p>

        <p className="product-category">
          Category: {product.category}
        </p>

        <div className="product-bottom">

          <span className="product-price">
            ₹{product.price}
          </span>

          <button
            className="add-cart-button"
            onClick={() => addToCart(product)}
          >
            🛒 Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;
