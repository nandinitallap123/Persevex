
import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard.jsx";
import { getProducts } from "./services/api";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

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

  // Get all unique categories
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // Filter products using search and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <h2>Artisan's Corner</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#artisans">Artisans</a>
          <a href="#about">About</a>
        </div>
      </nav>

      {/* Hero */}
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

      {/* Products */}
      <section className="products-section" id="products">
        <h2>Our Handmade Collection</h2>

        <p className="section-description">
          Find something special made by talented artisans.
        </p>

        {/* Search Bar */}
        <div className="search-container">
          <input
            type="text"
            placeholder="Search handmade products..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <span className="search-icon">🔍</span>
        </div>

        {/* Category Filters */}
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

        <p className="product-count">
          Showing {filteredProducts.length} of {products.length} products
        </p>

        {loading && <p>Loading products...</p>}

        {error && <p className="error-message">{error}</p>}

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

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>

      {/* Artisans */}
      <section className="artisans-section" id="artisans">
        <h2>Meet Our Artisans</h2>

        <p>
          We support talented creators and help them share
          their handmade products with the world.
        </p>
      </section>

      {/* About */}
      <section className="about-section" id="about">
        <h2>About Artisan's Corner</h2>

        <p>
          Artisan's Corner connects handmade product creators
          with customers who appreciate creativity and craftsmanship.
        </p>
      </section>

      {/* Footer */}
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
