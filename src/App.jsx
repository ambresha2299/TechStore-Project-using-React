import ProductCard from "./components/Product";
import products from "./components/data";
import "./App.css";

import { useState, useMemo, useEffect } from "react";

function App() {
  const allBrands = [...new Set(products.map((p) => p.brand))];

  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "" });
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Apply theme to body
  useEffect(() => {
    document.body.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by search term
    if (searchTerm) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by brand
    if (selectedBrand !== "All") {
      result = result.filter((product) => product.brand === selectedBrand);
    }

    // Sort products
    if (sortBy === "low-to-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-to-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [searchTerm, selectedBrand, sortBy]);

  // Show toast notification
  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2500);
  };

  // Add to cart function
  const handleAddToCart = (product) => {
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    showToast(`${product.name} added to cart! 🛒`);
  };

  // Remove from cart
  const handleRemoveFromCart = (productId) => {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  };

  // Update quantity
  const updateQuantity = (productId, change) => {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.max(0, item.quantity + change) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Toggle wishlist
  const handleToggleWishlist = (productId) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter((id) => id !== productId));
      showToast("Removed from wishlist 💔");
    } else {
      setWishlist([...wishlist, productId]);
      showToast("Added to wishlist ❤️");
    }
  };

  // Calculate total
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Cart items count
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  // Clear filters
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedBrand("All");
    setSortBy("default");
  };

  // Toggle theme
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <nav className="nav-container">
        <div className="nav-inner">
          <a href="" className="logo">
            <span className="logo-text">MobileStore</span>
          </a>
          <ul className="nav-links">
            <li>
              <a href="#">Products</a>
            </li>
            <li>
              <a href="#">Deals</a>
            </li>
            <li>
              <a href="#">Support</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
          </ul>
          <div className="nav-action">
            <button className="theme-toggle-btn" onClick={toggleTheme} title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
              {isDarkMode ? "☀️" : "🌙"}
            </button>
            <button className="nav-button">Sign in</button>
            <button className="nav-button primary" onClick={() => setIsCartOpen(true)}>
              View Cart {cartCount > 0 && `(${cartCount})`}
            </button>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">New Arrival 2025</p>
          <h1 className="hero-title">
            The Future Tech
            <br />
            <span className="hero-highlight">Is Here..</span>
          </h1>
          <p className="hero-description">
            Discover the latest in premium technology. From cutting-edge
            smartphones, find everything you need in one place.
          </p>
          <div className="hero-cta">
            <button className="btn-primary">Explore Products</button>
            <button className="btn-secondary">Watch Demo</button>
          </div>
          {/* Stats moved below content */}
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat">
              <span className="stat-number">200+</span>
              <span className="stat-label">Premium Phones</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Customer Support</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="section-header">
          <h2 className="section-title">Best Sellers</h2>
          <p className="sectio-subtitle">
            Our most popular products loved by customers
          </p>
        </div>
      </section>

      {/* Search and Filter Section - All Inline */}
      <div className="search-filter-container">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search phones..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button className="search-clear" onClick={() => setSearchTerm("")}>
              ✕
            </button>
          )}
        </div>

        {/* Sort Dropdown */}
        <div className="filter-dropdown">
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
          >
            <option value="default">Sort: Default</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
          </select>
        </div>

        {/* Brand Dropdown */}
        <div className="filter-dropdown">
          <select 
            value={selectedBrand} 
            onChange={(e) => setSelectedBrand(e.target.value)}
            className="filter-select"
          >
            <option value="All">All Brands</option>
            {allBrands.map((brand) => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </div>

        {/* Clear Filters Button */}
        {(selectedBrand !== "All" || sortBy !== "default" || searchTerm) && (
          <button className="clear-btn" onClick={clearFilters}>
            ✕ Clear
          </button>
        )}
      </div>

      {/* Results count */}
      <div className="results-info">
        <span className="results-count">
          Showing {filteredProducts.length} of {products.length} products
        </span>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((data, index) => (
            <ProductCard
              key={`${data.id}-${index}`}
              image={data.image}
              name={data.name}
              price={data.price}
              originalPrice={data.originalPrice}
              discount={data.discount}
              rating={data.rating}
              isBestSeller={data.isBestSeller}
              isWishlisted={wishlist.includes(data.id)}
              onAddToCart={() => handleAddToCart(data)}
              onToggleWishlist={() => handleToggleWishlist(data.id)}
            />
          ))
        ) : (
          <div className="no-results">
            <div className="no-results-icon">📱</div>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters</p>
            <button className="clear-filters-btn" onClick={clearFilters}>
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Cart Overlay */}
      <div
        className={`cart-overlay ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Cart Drawer */}
      <div className={`cart-drawer ${isCartOpen ? "open" : ""}`}>
        <div className="cart-header">
          <h2>🛒 Your Cart</h2>
          <button className="cart-close" onClick={() => setIsCartOpen(false)}>
            ✕
          </button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛒</div>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">
                    ₹{item.price * item.quantity}
                  </div>
                  <div className="cart-item-qty">
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, -1)}
                    >
                      −
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  className="cart-item-remove"
                  onClick={() => handleRemoveFromCart(item.id)}
                >
                  🗑
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <span>Total</span>
            <span>₹{cartTotal.toLocaleString()}</span>
          </div>
          <button className="checkout-btn" disabled={cartItems.length === 0}>
            Proceed to Checkout
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      <div className={`toast ${toast.show ? "show" : ""}`}>{toast.message}</div>
    </div>
  );
}

export default App;
