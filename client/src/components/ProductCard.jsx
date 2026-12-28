function ProductCard({ product }) {
  return (
    <div
      className="product-card"
      style={{ "--card-color": product.color || "#F5E6D3" }}
    >
      <div className="product-image">
        <img src={product.image} alt={product.name} />

        <span className="product-badge">
          Handmade
        </span>
      </div>

      <div className="product-info">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="product-bottom">
          <h4>₹{product.price}</h4>

          <button className="cart-button">
            Add to Cart +
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;