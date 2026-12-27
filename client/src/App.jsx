
function App() {
  const products = [
    {
      id: 1,
      name: "Handmade Ceramic Vase",
      price: 850,
      artisan: "Creative Clay Studio",
      image:
        "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600"
    },
    {
      id: 2,
      name: "Traditional Handmade Jewelry",
      price: 1200,
      artisan: "Artisan Jewels",
      image:
        "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600"
    },
    {
      id: 3,
      name: "Handcrafted Decorative Candle",
      price: 450,
      artisan: "Glow Crafts",
      image:
        "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600"
    },
    {
      id: 4,
      name: "Handmade Wooden Decor",
      price: 1500,
      artisan: "Wooden Wonders",
      image:
        "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600"
    }
  ];

  return (
    <div className="app">
      <header className="navbar">
        <h1 className="logo">Artisan's Corner</h1>

        <nav>
          <a href="/">Home</a>
          <a href="#products">Products</a>
          <a href="#artisans">Artisans</a>
          <a href="#about">About</a>
        </nav>

        <button className="login-btn">Login</button>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="hero-tagline">
            MADE WITH LOVE, CRAFTED WITH PASSION
          </p>

          <h2>Discover Handmade Treasures</h2>

          <p>
            Explore beautiful handcrafted products
            created by talented artisans.
            Every product tells a unique story.
          </p>

          <a href="#products" className="shop-btn">
            Explore Marketplace
          </a>
        </div>
      </section>

      <section id="products" className="products-section">
        <h2>Featured Products</h2>

        <p className="section-description">
          Discover unique creations made by skilled artisans.
        </p>

        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <img
                src={product.image}
                alt={product.name}
              />

              <div className="product-info">
                <h3>{product.name}</h3>

                <p className="artisan-name">
                  By {product.artisan}
                </p>

                <p className="price">
                  ₹{product.price}
                </p>

                <button className="cart-btn">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="artisans" className="artisan-section">
        <h2>Meet Our Artisans</h2>

        <p>
          Supporting independent creators and
          celebrating traditional craftsmanship.
        </p>

        <button className="shop-btn">
          Become a Seller
        </button>
      </section>

      <section id="about" className="about-section">
        <h2>Our Story</h2>

        <p>
          Artisan's Corner is a marketplace that
          connects creative artisans with customers
          who appreciate unique handmade products.
        </p>
      </section>

      <footer>
        <h3>Artisan's Corner</h3>

        <p>
          Celebrating creativity and craftsmanship.
        </p>

        <p>© 2026 Artisan's Corner</p>
      </footer>
    </div>
  );
}

export default App;
