
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const Product = require("./models/Product");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });

// Home API
app.get("/", (req, res) => {
  res.send("Welcome to Artisan's Corner API!");
});

// Original 12 Products
const products = [
  {
    id: 1,
    name: "Handmade Pottery",
    description: "Beautiful handcrafted ceramic pottery.",
    price: 799,
    category: "Home Decor",
    color: "#FCE4D6",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61"
  },
  {
    id: 2,
    name: "Traditional Jewelry",
    description: "Elegant handmade jewelry.",
    price: 599,
    category: "Jewelry",
    color: "#F8D7E8",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d"
  },
  {
    id: 3,
    name: "Handwoven Basket",
    description: "Eco-friendly artisan basket.",
    price: 449,
    category: "Handicrafts",
    color: "#E5D5B8",
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7"
  },
  {
    id: 4,
    name: "Handmade Decor",
    description: "Beautiful handmade home decor.",
    price: 999,
    category: "Home Decor",
    color: "#D8E8D1",
    image: "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9"
  },
  {
    id: 5,
    name: "Colorful Vase",
    description: "Decorative vase made with artistic care.",
    price: 699,
    category: "Home Decor",
    color: "#DCE6F8",
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d"
  },
  {
    id: 6,
    name: "Artisan Handbag",
    description: "Stylish handcrafted bag.",
    price: 1199,
    category: "Fashion",
    color: "#F4DCC8",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3"
  },
  {
    id: 7,
    name: "Wooden Craft",
    description: "Traditional wooden artwork.",
    price: 899,
    category: "Handicrafts",
    color: "#EAD8C0",
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38"
  },
  {
    id: 8,
    name: "Handmade Candle",
    description: "A lovely candle for a cozy atmosphere.",
    price: 299,
    category: "Lifestyle",
    color: "#F8E8B0",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59"
  },
  {
    id: 9,
    name: "Crafted Wall Art",
    description: "Unique wall art for creative spaces.",
    price: 1499,
    category: "Art",
    color: "#E5D8F5",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5"
  },
  {
    id: 10,
    name: "Handmade Earrings",
    description: "Artistic handmade earrings.",
    price: 349,
    category: "Jewelry",
    color: "#F6D9DC",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908"
  },
  {
    id: 11,
    name: "Decorative Cushion",
    description: "Comfortable cushion with artistic style.",
    price: 549,
    category: "Home Decor",
    color: "#D5E9E6",
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2"
  },
  {
    id: 12,
    name: "Handmade Gift Box",
    description: "A thoughtful gift for someone special.",
    price: 799,
    category: "Gifts",
    color: "#F5D8B8",
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48"
  }
];

// Get All Products from MongoDB
app.get("/api/products", async (req, res) => {
  try {
    const dbProducts = await Product.find();

    // Show original products if database is empty
    if (dbProducts.length === 0) {
      return res.json(products);
    }

    res.json(dbProducts);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch products",
      error: error.message
    });
  }
});

// Get Single Product
app.get("/api/products/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching product",
      error: error.message
    });
  }
});

// Add New Product to MongoDB
app.post("/api/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();

    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({
      message: "Failed to add product",
      error: error.message
    });
  }
});

// Server Startup
const PORT = process.env.PORT || 5000;

mongoose.connection.once("open", () => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
