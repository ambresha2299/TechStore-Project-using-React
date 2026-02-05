import "./Product.css";

export default function ProductCard({
  image,
  name,
  price,
  originalPrice,
  discount,
  rating,
  isBestSeller,
  isWishlisted,
  onAddToCart,
  onToggleWishlist,
}) {
  return (
    <div className="product-card">
      {discount && <span className="dicount-badge">{discount}</span>}
      <button
        className={`wishlisted ${isWishlisted ? "active" : ""}`}
        onClick={onToggleWishlist}
      >
        {isWishlisted ? "❤️" : "🤍"}
      </button>
      <div className="image-container">
        <img src={image} alt={name} className="product-image" />
      </div>
      <div className="card-content">
        <h3 className="product-name">{name}</h3>
        <div className="rating">
          <span className="stars">&#9734;&#9734;&#9734;&#9734;&#9734;</span>
          <span className="rating-value">{rating}</span>
          {isBestSeller && <span className="bestseller-tag">Bestseller</span>}
        </div>
        <div className="pricr-row">
          <span className="price">₹{price}</span>
          {originalPrice && (
            <span className="original-price">${originalPrice}</span>
          )}
        </div>
        <button className="add-btn" onClick={onAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
