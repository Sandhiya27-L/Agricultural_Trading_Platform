import { useEffect, useState } from "react";
import axios from "axios";
import "./BrowseProducts.css";

function BrowseProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  // Filter products on search
  useEffect(() => {
    const applyFilter = () => {
      const filtered = products.filter(
        (p) =>
          (p.productName?.toLowerCase() || "").includes(search.toLowerCase()) ||
          (p.category?.toLowerCase() || "").includes(search.toLowerCase()) ||
          (p.farmer?.name?.toLowerCase() || "").includes(search.toLowerCase())
      );
      setFilteredProducts(filtered);
    };

    applyFilter();
  }, [search, products]);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8080/products/all",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (error) {
      console.error("Failed to fetch products", error);
    }
  };

  // Add product to cart in localStorage
  const addToCart = (product) => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if product already exists in cart
    const existing = storedCart.find(
      (item) => item.productId === product.productId
    );

    if (existing) {
      existing.quantity += 1; // Increase quantity
    } else {
      storedCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(storedCart));
    alert(`${product.productName} added to cart`);
  };

  return (
    <div className="browse-container">
      <h2 className="title">Browse Products 🛒</h2>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search by product, category or farmer..."
        className="search-box"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* PRODUCTS */}
      <div className="product-grid">
        {filteredProducts.length === 0 ? (
          <p>No products found</p>
        ) : (
          filteredProducts.map((product) => (
            <div className="product-card" key={product.productId}>
              <img
                src={`http://localhost:8080${product.imageUrl}`}
                alt={product.productName}
                onError={(e) => {
                  e.target.src = "/images/placeholder.png";
                }}
              />

              <h3>{product.productName}</h3>
              <p className="farmer-name">👨‍🌾 {product.farmer?.name}</p>
              <p className="category">📂 {product.category}</p>
              <p>₹{product.price}</p>
              <p>Qty: {product.quantity}</p>

              <button
                className="cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default BrowseProducts;
