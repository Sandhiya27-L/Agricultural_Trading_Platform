import { useEffect, useState } from "react";
import "./AdminProducts.css";

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [error, setError] = useState("");

  // ================== FETCH PRODUCTS ==================
  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/admin/products", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to fetch products");

      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products", err);
      setError("Failed to load products: " + err.message);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ================== DELETE PRODUCT ==================
  const deleteProduct = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:8080/admin/product/${productId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 200) {
        // Remove deleted product from UI
        setProducts(products.filter((p) => p.productId !== productId));
        alert("Product deleted successfully");
      } else {
        // Handle FK constraint or other errors
        const message = await res.text();
        alert(message);
      }
    } catch (err) {
      console.error("Error deleting product", err);
      alert("Failed to delete product");
    }
  };

  // ================== FILTER PRODUCTS ==================
  const filteredProducts = products.filter((p) => {
    return (
      p.productName.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (categoryFilter === "" || p.category === categoryFilter)
    );
  });

  // ================== UNIQUE CATEGORIES ==================
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div className="admin-products-container">
      <h2>All Products</h2>
      {error && <p className="error">{error}</p>}

      {/* SEARCH & FILTER */}
      <div className="product-controls">
        <input
          type="text"
          placeholder="Search by product name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* PRODUCTS TABLE */}
      {filteredProducts.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <table className="products-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Farmer</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((p) => (
              <tr key={p.productId}>
                <td>{p.productId}</td>
                <td>{p.productName}</td>
                <td>{p.category}</td>
                <td>₹{p.price}</td>
                <td>{p.quantity}</td>
                <td>{p.farmer?.name}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteProduct(p.productId)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminProducts;
