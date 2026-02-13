import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "./EditProduct.css";

const EditProduct = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    productName: "",
    category: "",
    price: "",
    quantity: "",
  });

  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  // 🔹 Fetch product details
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `http://localhost:8080/products/${productId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setProduct({
          productName: res.data.productName,
          category: res.data.category,
          price: res.data.price,
          quantity: res.data.quantity,
        });
      } catch (err) {
        console.error(err);
        setError("Failed to load product");
      }
    };

    fetchProduct();
  }, [productId]);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // 🔹 Handle image change
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // 🔹 Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("productName", product.productName);
      formData.append("category", product.category);
      formData.append("price", product.price);
      formData.append("quantity", product.quantity);

      if (image) {
        formData.append("image", image);
      }

      await axios.put(
        `http://localhost:8080/products/update/${productId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Product updated successfully");
      navigate("/farmer/my-products");
    } catch (err) {
      console.error(err);
      alert("Failed to update product");
    }
  };

  return (
    <div className="edit-product-container">
      <h2>Edit Product</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit} className="edit-product-form">
        <input
          type="text"
          name="productName"
          placeholder="Product Name"
          value={product.productName}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={product.category}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={product.price}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={product.quantity}
          onChange={handleChange}
          required
        />

        {/* Optional image update */}
        <input type="file" onChange={handleImageChange} />

        <button type="submit">Update Product</button>
      </form>
    </div>
  );
};

export default EditProduct;
