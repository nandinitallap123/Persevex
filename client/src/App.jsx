
import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard.jsx";
import { getProducts } from "./services/api";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  return (
    <div className="app">
      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>Artisan's Corner</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#artisans">Artisans</a>
          <a href="#about">About</a>
        </div>
      </nav>

      {/* Hero Section */}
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

      {/* Products Section */}
      <section className="products-section" id="products">
        <h2>Featured Products</h2>

        <p className="section-description">
          Discover beautiful creations made by skilled hands.
        </p>

        {loading && (
          <p className="loading-message">
            Loading products...
          </p>
        )}

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p>No products available.</p>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>

      {/* Artisans Section */}
      <section className="artisans-section" id="artisans">
        <h2>Meet Our Artisans</h2>

        <p>
          We support talented creators and help them
          share their handmade products with the world.
        </p>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <h2>About Artisan's Corner</h2>

        <p>
          Artisan's Corner is a marketplace that connects
          handmade product creators with customers who
          appreciate creativity and craftsmanship.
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
