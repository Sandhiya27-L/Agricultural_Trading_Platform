import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./MyProducts.css";

const MyProducts = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("token");
        const farmerId = localStorage.getItem("farmerId");

        console.log("Fetching products for farmerId:", farmerId);

        if (!token || !farmerId) {
          setError("User not logged in or missing farmerId");
          console.warn("Token or farmerId missing:", { token, farmerId });
          return;
        }

        const response = await axios.get(
          `http://localhost:8080/products/farmer/${farmerId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        console.log("Products fetched:", response.data);

        if (!response.data || !Array.isArray(response.data)) {
          setError("Invalid product data from backend");
          console.error("Invalid response:", response);
          return;
        }

        setProducts(response.data);
        setFilteredProducts(response.data);
      } catch (err) {
        console.error("Error fetching products:", err);
        if (err.response) {
          console.error("Backend response:", err.response.data);
          setError("Failed to load products: " + err.response.data);
        } else {
          setError("Failed to load products: " + err.message);
        }
      }
    };

    fetchProducts();
  }, []);

  // Fallback image
  const handleImageError = (e) => {
    e.target.src = "/images/placeholder.png";
  };

  // EDIT PRODUCT
  const handleEdit = (productId) => {
    navigate(`/farmer/edit-product/${productId}`);
  };

  // DELETE PRODUCT
  const handleDelete = async (productId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );
    if (!confirmDelete) return;

    console.log("Deleting productId:", productId);
    const token = localStorage.getItem("token");
    console.log("Token:", token);

    try {
      const res = await axios.delete(
        `http://localhost:8080/products/${productId}`,
        { headers: { Authorization: `Bearer ${token}` } },
      );
      console.log("Delete response:", res.data);

      const updated = products.filter((p) => p.productId !== productId);
      setProducts(updated);
      setFilteredProducts(updated);

      alert("Product deleted successfully");
    } catch (err) {
      console.error("Error deleting product:", err.response || err);
      if (err.response && err.response.data) {
        alert(err.response.data);
      } else {
        alert("Failed to delete product");
      }
    }
  };

  useEffect(() => {
    let result = products;

    if (searchTerm) {
      result = result.filter((p) =>
        p.productName.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    setFilteredProducts(result);
  }, [searchTerm, selectedCategory, products]);
  const categories = ["All", ...new Set(products.map((p) => p.category))];

  return (
    <div className="my-products-container">
      <h2>My Products</h2>
      <div className="product-filters">
        <input
          type="text"
          placeholder="Search product..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat, i) => (
            <option key={i} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="error">{error}</p>}

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.productId}>
              <img
                src={`http://localhost:8080${product.imageUrl}`}
                alt={product.productName}
                onError={handleImageError}
              />

              <h3>{product.productName}</h3>
              <p>Category: {product.category}</p>
              <p>Price: ₹{product.price}</p>
              <p>Quantity: {product.quantity}</p>

              <div className="product-actions">
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(product.productId)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(product.productId)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyProducts;
