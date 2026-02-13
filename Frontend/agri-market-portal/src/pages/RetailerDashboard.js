import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import "./RetailerDashboard.css";

function RetailerDashboard() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const retailerId = localStorage.getItem("retailerId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/orders/retailer/${retailerId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setOrders(res.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [retailerId, token]);

  // ---------------- ANALYTICS ----------------
  const totalOrders = new Set(orders.map((o) => o.orderId)).size;
  const totalProducts = orders.reduce((sum, o) => sum + o.quantity, 0);
  const totalSpent = orders.reduce((sum, o) => sum + o.totalAmount, 0);

  const today = new Date().toISOString().split("T")[0];
  const todaySpent = orders
    .filter((o) => o.createdAt?.startsWith(today))
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthSpent = orders
    .filter((o) => {
      const d = new Date(o.createdAt);
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    })
    .reduce((sum, o) => sum + o.totalAmount, 0);

  // 📈 Revenue trend per day
  const revenueMap = {};
  orders.forEach((o) => {
    const date = o.createdAt?.split("T")[0];
    revenueMap[date] = (revenueMap[date] || 0) + o.totalAmount;
  });
  const revenueData = Object.entries(revenueMap).map(([date, revenue]) => ({
    date,
    revenue,
  }));

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <div className="dashboard-container">
      <div className="main-content">
        <h1>Welcome, Retailer 🛒</h1>
        <p className="subtitle">Sales & Analytics Overview</p>

        {orders.length === 0 ? (
          <p>No orders yet. Browse products to start purchasing!</p>
        ) : (
          <>
            {/* ---------- STATS CARDS ---------- */}
            <div className="stats">
              <div className="card">
                <h3>Total Orders</h3>
                <p>{totalOrders}</p>
              </div>

              <div className="card">
                <h3>Products Purchased</h3>
                <p>{totalProducts}</p>
              </div>

              <div className="card">
                <h3>Total Revenue</h3>
                <p>₹{totalSpent}</p>
              </div>

              <div className="card highlight">
                <h3>Today Revenue</h3>
                <p>₹{todaySpent}</p>
              </div>

              <div className="card highlight">
                <h3>This Month</h3>
                <p>₹{monthSpent}</p>
              </div>
            </div>

            {/* ---------- CHART ---------- */}
            <div className="chart-box">
              <h3>Revenue Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="revenue" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {/* ---------- ACTION BUTTONS ---------- */}
        <div className="actions">
          <button onClick={() => navigate("/retailer/browse-products")}>
            Browse Products
          </button>
          <button onClick={() => navigate("/retailer/orders")}>
            View Orders
          </button>
        </div>
      </div>
    </div>
  );
}

export default RetailerDashboard;
