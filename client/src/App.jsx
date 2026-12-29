
import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";
import { getProducts } from "./services/api";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [cart, setCart] = useState(() => {
  const savedCart = localStorage.getItem("artisanCart");

  return savedCart ? JSON.parse(savedCart) : [];
});
useEffect(() => {
  localStorage.setItem("artisanCart", JSON.stringify(cart));
}, [cart]);

  // Fetch products from backend
  useEffect(() => {
    getProducts()
      .then((response) => {
        setProducts(response.data);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setError("Unable to load products. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Get product categories
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // Search and category filtering
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Add product to cart
  const addToCart = (product) => {
    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1,
        },
      ]);
    }
  };

  // Calculate cart item count
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>Artisan's Corner</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#artisans">Artisans</a>
          <a href="#about">About</a>

          <a href="#cart" className="cart-nav-link">
            🛒 Cart ({cartCount})
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <h1>Discover Handmade Treasures</h1>

        <p>
          Explore unique handmade products created
          with love by talented artisans.
        </p>

        <a href="#products" className="hero-button">
          Explore Products
        </a>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="products-section" id="products">

        <h2>Our Handmade Collection</h2>

        <p className="section-description">
          Find something special made by talented artisans.
        </p>

        {/* SEARCH BAR */}
        <div className="search-container">
          <input
            type="text"
            placeholder="Search handmade products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <span className="search-icon">🔍</span>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "category-button active"
                  : "category-button"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PRODUCT COUNT */}
        <p className="product-count">
          Showing {filteredProducts.length} of {products.length} products
        </p>

        {/* LOADING MESSAGE */}
        {loading && (
          <p className="loading-message">
            Loading handmade products...
          </p>
        )}

        {/* ERROR MESSAGE */}
        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        {/* NO PRODUCTS FOUND */}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="no-products">
            <h3>Oops! No products found 🛍️</h3>

            <p>Try another search or category.</p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* PRODUCT GRID */}
        {!loading && !error && filteredProducts.length > 0 && (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
              />
            ))}
          </div>
        )}

      </section>

      {/* SHOPPING CART */}
      <Cart
        cart={cart}
        setCart={setCart}
      />

      {/* ARTISANS SECTION */}
      <section className="artisans-section" id="artisans">
        <h2>Meet Our Artisans</h2>

        <p>
          We support talented creators and help them share
          their handmade products with the world.
        </p>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <h2>About Artisan's Corner</h2>

        <p>
          Artisan's Corner is a marketplace that connects
          handmade product creators with customers who
          appreciate creativity and craftsmanship.
        </p>
      </section>

      {/* FOOTER */}
      <footer>
        <p>
          © 2026 Artisan's Corner. Supporting creativity
          and handmade craftsmanship.
        </p>
      </footer>

    </div>
  );
}

export default App;
