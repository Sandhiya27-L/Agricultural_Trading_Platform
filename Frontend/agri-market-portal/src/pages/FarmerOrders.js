import { useEffect, useState } from "react";
import axios from "axios";
import "./FarmerOrders.css";

function FarmerOrders() {
  const [orders, setOrders] = useState([]);

  const farmerId = localStorage.getItem("farmerId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!farmerId || !token) return;

    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/orders/farmer/${farmerId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setOrders(res.data);
      } catch (err) {
        console.error("Error fetching orders", err);
      }
    };

    fetchOrders();
  }, [farmerId, token]);

  return (
    <div className="orders-container">
      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        <div className="orders-grid">
          {orders.map((o) => (
            <div className="order-card" key={o.id}>
              <div className="image-wrapper">
                <img
                  src={`http://localhost:8080${o.product.imageUrl}`}
                  alt={o.product.productName}
                />
                <span className={`status-badge ${o.status.toLowerCase()}`}>
                  {o.status}
                </span>
              </div>

              <div className="card-body">
                <h3>{o.product.productName}</h3>
                <p className="category">{o.product.category}</p>

                <div className="details">
                  <span>Retailer: {o.retailer.name}</span>
                  <span>Qty: {o.quantity}</span>
                </div>

                <div className="price-row">
                  <span>₹{o.price} / unit</span>
                  <strong>₹{o.totalAmount}</strong>
                </div>

                
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FarmerOrders;
