import React, { useEffect, useState, useCallback } from "react";
import "./AdminOrders.css";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [error, setError] = useState("");

  const statusOptions = [
    "Placed",
    "Confirmed",
    "Processing",
    "Shipping",
    "Delivered",
    "Cancelled",
  ];

  // ================== FETCH ORDERS ==================
  const fetchOrders = useCallback(async () => {
    try {
      const token = localStorage.getItem("token");
      const url = statusFilter
        ? `http://localhost:8080/admin/orders?status=${statusFilter}`
        : "http://localhost:8080/admin/orders";

      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to fetch orders");

      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error("Error fetching orders", err);
      setError("Failed to load orders");
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // ================== UPDATE STATUS ==================
  const updateStatus = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `http://localhost:8080/admin/orders/${orderId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        },
      );

      if (!res.ok) throw new Error("Failed to update status");

      fetchOrders();
    } catch (err) {
      console.error("Error updating status", err);
      alert("Failed to update order status");
    }
  };

  // ================== CANCEL ORDER ==================
  const cancelOrder = (orderId) => {
    if (window.confirm("Are you sure you want to cancel this order?")) {
      updateStatus(orderId, "Cancelled");
    }
  };

  return (
    <div className="admin-orders-container">
      <h2>All Orders</h2>
      {error && <p className="error">{error}</p>}

      {/* STATUS FILTER */}
      <div className="filter-bar">
        <label>Status:</label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All</option>
          {statusOptions.map((s, i) => (
            <option key={i} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* ORDERS TABLE */}
      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Retailer</th>
              <th>Farmer ID</th>
              <th>Product</th>
              <th>Qty</th>
              <th>Total</th>
              <th>Status</th>
              <th>Rating</th>
              <th>Review</th>
              <th>Update</th>
              <th>Cancel</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.retailer?.name}</td>
                <td>{o.farmer?.id}</td>
                <td>{o.product?.productName}</td>
                <td>{o.quantity}</td>
                <td>₹{o.totalAmount}</td>
                <td>{o.status}</td>
                <td>
                  {o.rating ? "⭐".repeat(o.rating) + ` (${o.rating}/5)` : "-"}
                </td>

                {/* 📝 Review */}
                <td>{o.review || "-"}</td>

                <td>
                  <select
                    value={o.status}
                    disabled={
                      o.status === "Delivered" || o.status === "Cancelled"
                    }
                    onChange={(e) => updateStatus(o.id, e.target.value)}
                  >
                    {statusOptions.map((s, i) => (
                      <option key={i} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <button
                    className="cancel-btn"
                    disabled={
                      o.status === "Delivered" || o.status === "Cancelled"
                    }
                    onClick={() => cancelOrder(o.id)}
                  >
                    Cancel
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

export default AdminOrders;
