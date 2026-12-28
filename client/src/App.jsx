
import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  const products = [
    {
      id: 1,
      name: "Handmade Pottery",
      description: "Beautiful handcrafted ceramic pottery.",
      price: 799,
      image:
        "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61"
    },
    {
      id: 2,
      name: "Traditional Jewelry",
      description: "Unique handmade jewelry for every occasion.",
      price: 599,
      image:
        "https://images.unsplash.com/photo-1611652022419-a9419f74343d"
    },
    {
      id: 3,
      name: "Handwoven Basket",
      description: "Eco-friendly baskets made by skilled artisans.",
      price: 449,
      image:
        "https://images.unsplash.com/photo-1590874103328-eac38a683ce7"
    },
    {
      id: 4,
      name: "Handmade Decor",
      description: "Decorate your home with artisan creations.",
      price: 999,
      image:
        "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9"
    }
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <h2>Artisan's Corner</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#artisans">Artisans</a>
          <a href="#about">About</a>
        </div>
      </nav>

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

      <section className="products-section" id="products">
        <h2>Featured Products</h2>

        <p className="section-description">
          Discover beautiful creations made by skilled hands.
        </p>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>

      <section className="artisans-section" id="artisans">
        <h2>Meet Our Artisans</h2>

        <p>
          We support talented creators and help them
          share their handmade products with the world.
        </p>
      </section>

      <section className="about-section" id="about">
        <h2>About Artisan's Corner</h2>

        <p>
          Artisan's Corner is a marketplace that connects
          handmade product creators with customers who
          appreciate creativity and craftsmanship.
        </p>
      </section>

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
