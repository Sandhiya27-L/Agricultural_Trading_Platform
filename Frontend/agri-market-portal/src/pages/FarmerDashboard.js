import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import "./FarmerDashboard.css";
import "./FarmerAnalytics.css";


function FarmerDashboard() {
  const navigate = useNavigate();
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalOrders, setTotalOrders] = useState(0);
  const [totalEarnings, setTotalEarnings] = useState(0);
  const [analytics, setAnalytics] = useState(null);
  const [dailySales, setDailySales] = useState([]);
  const [productSales, setProductSales] = useState([]);
  const [loading, setLoading] = useState(true);

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28BFE", "#FF6699"];

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem("token");
        const farmerId = localStorage.getItem("farmerId");
        if (!token || !farmerId) return;

        // Products
        const productsRes = await axios.get(
          `http://localhost:8080/products/farmer/${farmerId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTotalProducts(productsRes.data.length);

        // Orders
        const ordersRes = await axios.get(
          `http://localhost:8080/orders/farmer/${farmerId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const orders = ordersRes.data;
        setTotalOrders(new Set(orders.map(o => o.orderId)).size);
        setTotalEarnings(orders.reduce((sum, o) => sum + o.totalAmount, 0));

        // Analytics
        const analyticsRes = await axios.get(
          `http://localhost:8080/orders/farmer/${farmerId}/analytics`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setAnalytics(analyticsRes.data.summary);
        setDailySales(analyticsRes.data.dailySales || []);
        setProductSales(analyticsRes.data.productSales || []);

      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <div className="dashboard-container">
      <div className="main-content">
        <h1>Welcome, Farmer 👨‍🌾</h1>
        <p className="subtitle">Manage your products and orders</p>
        
        {/* ===== Basic Stats ===== */}
        <div className="stats">
          <div className="card">
            <h3>Total Products</h3>
            <p>{totalProducts}</p>
          </div>
          <div className="card">
            <h3>Total Orders</h3>
            <p>{totalOrders}</p>
          </div>
          <div className="card">
            <h3>Total Earnings</h3>
            <p>₹{totalEarnings}</p>
          </div>
        </div>

        {/* ===== Sales & Analytics ===== */}
        <h2 style={{ marginTop: "30px" }}>📊 Sales & Analytics</h2>

        {/* Summary Analytics */}
        {analytics && (
          <div className="stats">
            
            <div className="card">
              <h3>Total Revenue</h3>
              <p>₹{analytics.totalRevenue}</p>
            </div>
            <div className="card">
              <h3>Total Quantity Sold</h3>
              <p>{analytics.totalQuantity}</p>
            </div>
          </div>
        )}

        {/* ===== Charts ===== */}
        <div className="charts-grid">
          {/* Daily Revenue */}
          <div className="chart-box">
            <h4>Daily Revenue</h4>
            {dailySales.length === 0 ? (
              <p>No data available</p>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={dailySales}>
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#0088FE" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Product Quantity */}
          <div className="chart-box">
            <h4>Product-wise Quantity Sold</h4>
            {productSales.length === 0 ? (
              <p>No data available</p>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={productSales}>
                  <XAxis dataKey="productName" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="quantity" fill="#00C49F" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* 🥧 Revenue Split Pie Chart */}
          <div className="chart-box">
            <h4>Revenue Split by Product</h4>
            {productSales.length === 0 ? (
              <p>No data available</p>
            ) : (
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={productSales}
                    dataKey="revenue"
                    nameKey="productName"
                    outerRadius={100}
                    label
                  >
                    {productSales.map((_, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${value}`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="actions">
          <button onClick={() => navigate("/farmer/add-product")}>
            Add New Product
          </button>
          <button onClick={() => navigate("/farmer/orders")}>
            View Orders
          </button>
        </div>
      </div>
    </div>
  );
}

export default FarmerDashboard;
