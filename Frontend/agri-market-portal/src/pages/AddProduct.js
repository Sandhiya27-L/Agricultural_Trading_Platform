import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AddProduct.css";

const AddProduct = () => {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    productName: "",
    category: "",
    price: "",
    quantity: "",
  });
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  // Update input fields
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // Image file change
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // Submit form
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!product.productName || !product.category || !product.price || !product.quantity || !image) {
    setMessage("Please fill all fields and select an image.");
    return;
  }

  try {
    const formData = new FormData();
    formData.append("productName", product.productName);
    formData.append("category", product.category);
    formData.append("price", product.price);
    formData.append("quantity", product.quantity);
    formData.append("image", image);

    const token = localStorage.getItem("token");
    const farmerId = localStorage.getItem("farmerId"); // make sure you store this at login
    console.log("Token:", token);
    console.log("FarmerId:", farmerId);
    console.log("FormData:", product, image);
    


    const response = await axios.post(
      `http://localhost:8080/products/save/${farmerId}`, // ✅ include farmerId
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("Product added:", response.data);
    setMessage("Product added successfully!");
    
    setTimeout(() => navigate("/farmer/dashboard"), 1000);

  } catch (error) {
  console.error("Error adding product:", error.response || error);

  if (error.response && error.response.status === 403) {
    setMessage("⚠️ Your account is not verified yet. Upload documents and wait for admin approval.");
  } else {
    setMessage("❌ Error adding product. Please try again.");
  }
}
};

  return (
    <div className="add-product-container">
      <h2>Add New Product</h2>
      {message && <p className="message">{message}</p>}

      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="form-group">
          <label>Product Name:</label>
          <input
            type="text"
            name="productName"
            value={product.productName}
            onChange={handleChange}
            placeholder="Enter product name"
          />
        </div>

        <div className="form-group">
          <label>Category:</label>
          <input
            type="text"
            name="category"
            value={product.category}
            onChange={handleChange}
            placeholder="Enter category"
          />
        </div>

        <div className="form-group">
          <label>Price (₹):</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            placeholder="Enter price"
          />
        </div>

        <div className="form-group">
          <label>Quantity:</label>
          <input
            type="number"
            name="quantity"
            value={product.quantity}
            onChange={handleChange}
            placeholder="Enter quantity"
          />
        </div>

        <div className="form-group">
          <label>Product Image:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
};

export default AddProduct;
