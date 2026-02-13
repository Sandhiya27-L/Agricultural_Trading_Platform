import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./RetailerDashboard.css"; // you can reuse styles

function RetailerLayout() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/retailer/login");
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>
        <div className="sidebar-top">
          <h2 className="logo">{isOpen ? "AgriMarket" : "AM"}</h2>
          <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
            ☰
          </button>
        </div>

        <ul className="menu">
          <li onClick={() => navigate("/retailer/dashboard")}>
            🏠 <span>Dashboard</span>
          </li>

          <li onClick={() => navigate("/retailer/browse-products")}>
            🛒 <span>Browse Products</span>
          </li>


          <li onClick={() => navigate("/retailer/cart")}>
            🧺 <span>Cart</span>
          </li>

          <li onClick={() => navigate("/retailer/orders")}>
            📦 <span>My Orders</span>
          </li>

          <li
            onClick={() => navigate("/retailer/notifications")}
          >
            🔔 <span>Notifications</span>
          </li>

          <li onClick={() => navigate("/retailer/feedback")}>
            ⭐ <span>Feedback</span>
          </li>

          <li onClick={() => navigate("/retailer/profile")}>
            👤 <span>Profile</span>
          </li>

          <li onClick={() => navigate("/retailer/help")}>
            ? <span>Help</span>
          </li>
        </ul>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <Outlet context={{ userId: localStorage.getItem("retailerId"), role: 'RETAILER' }} />
      </main>
    </div>
  );
}

export default RetailerLayout;
