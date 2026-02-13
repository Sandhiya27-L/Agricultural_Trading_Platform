import { useEffect, useState } from "react";

function AdminDashboard() {
  const [farmersCount, setFarmersCount] = useState(0);
  const [retailersCount, setRetailersCount] = useState(0);
  const [ordersCount, setOrdersCount] = useState(0);

  const [totalRevenue, setTotalRevenue] = useState(0);
  const [monthlySales, setMonthlySales] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [orderStatus, setOrderStatus] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    // ✅ Farmers count
    fetch("http://localhost:8080/farmers/all")
      .then((res) => res.json())
      .then((data) => setFarmersCount(data.length))
      .catch((err) => console.error("Error fetching farmers:", err));

    // ✅ Retailers count
    fetch("http://localhost:8080/retailers/all")
      .then((res) => res.json())
      .then((data) => setRetailersCount(data.length))
      .catch((err) => console.error("Error fetching retailers:", err));

    // ✅ Orders count
    const fetchOrdersCount = async () => {
      try {
        const res = await fetch("http://localhost:8080/admin/orders/all", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const text = await res.text();
        const data = text ? JSON.parse(text) : [];
        setOrdersCount(data.length);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };
    fetchOrdersCount();

    // ✅ Analytics
    fetch("http://localhost:8080/admin/dashboard", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setTotalRevenue(data.totalRevenue);
        setMonthlySales(data.monthlySales);
        setTopProducts(data.topProducts);
        setOrderStatus(data.orderStatus);
      })
      .catch((err) => console.error("Error fetching analytics:", err));
  }, [token]);

  return (
    <div style={styles.container}>
      <h1>Admin Dashboard</h1>

      {/* ===== TOP CARDS ===== */}
      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Total Farmers</h3>
          <p>{farmersCount}</p>
        </div>

        <div style={styles.card}>
          <h3>Total Retailers</h3>
          <p>{retailersCount}</p>
        </div>

        <div style={styles.card}>
          <h3>Total Orders</h3>
          <p>{ordersCount}</p>
        </div>

        <div style={styles.card}>
          <h3>Total Revenue</h3>
          <p>₹{totalRevenue}</p>
        </div>
      </div>

      {/* ===== MONTHLY SALES ===== */}
      <h2 style={{ marginTop: 40 }}>📈 Monthly Sales</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Month</th>
            <th>Year</th>
            <th>Revenue</th>
          </tr>
        </thead>
        <tbody>
          {monthlySales.map((m, i) => (
            <tr key={i}>
              <td>{m[0]}</td>
              <td>{m[1]}</td>
              <td>₹{m[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ===== TOP PRODUCTS ===== */}
      <h2 style={{ marginTop: 40 }}>🔥 Top Products</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th>Product</th>
            <th>Quantity Sold</th>
            <th>Revenue</th>
          </tr>
        </thead>
        <tbody>
          {topProducts.map((p, i) => (
            <tr key={i}>
              <td>{p[0]}</td>
              <td>{p[1]}</td>
              <td>₹{p[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>

     
      {/* ===== ORDER STATUS ===== */}
<h2 style={{ marginTop: 40 }}>📦 Order Status</h2>
<div style={styles.statusGrid}>
  {orderStatus.map((s, i) => {
    const status = s[0];
    const count = s[1];

    const color =
  status === "Placed" ? "#1976d2" :
  status === "Confirmed" ? "#673ab7" :   // 💜 purple
  status === "Shipped" ? "#ff9800" :
  status === "Delivered" ? "#4caf50" :
  status === "Cancelled" ? "#f44336" :
  "#9e9e9e";


    return (
      <div key={i} style={{ ...styles.statusCard, borderLeft: `6px solid ${color}` }}>
        <h4 style={{ margin: 0, color }}>{status}</h4>
        <p style={{ fontSize: 22, margin: "6px 0 0", fontWeight: "bold" }}>{count}</p>
      </div>
    );
  })}
</div>

        
      </div>
    
  );
}

const styles = {
  container: { padding: 30 },
  cards: { display: "flex", gap: 20, marginTop: 20, flexWrap: "wrap" },
  card: {
    flex: 1,
    minWidth: 180,
    padding: 20,
    background: "white",
    borderRadius: 8,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 10,
  },
  statusGrid: {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
  gap: 20,
},

statusCard: {
  background: "#fff",
  padding: 16,
  borderRadius: 10,
  boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
  textAlign: "left",
},

  
};

export default AdminDashboard;
