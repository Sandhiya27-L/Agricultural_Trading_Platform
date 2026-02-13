import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "./FarmerDashboard.css";

function FarmerLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isOpen, setIsOpen] = useState(true);
  const [active, setActive] = useState("/farmer/dashboard");

  useEffect(() => {
    // Update active menu item on route change
    setActive(location.pathname);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/farmer/login");
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>
        <div className="sidebar-top">
          <h2 className="logo" title="Agri Market">
            {isOpen ? "Agri Market" : "AM"}
          </h2>

          <button className="hamburger" onClick={() => setIsOpen(!isOpen)}>
            ☰
          </button>
        </div>

        <ul className="menu">
          <li
            title="Dashboard"
            className={active === "/farmer/dashboard" ? "active" : ""}
            onClick={() => navigate("/farmer/dashboard")}
          >
            🏠 <span>Dashboard</span>
          </li>

          <li
            title="My Products"
            className={active === "/farmer/my-products" ? "active" : ""}
            onClick={() => navigate("/farmer/my-products")}
          >
            🌾 <span>My Products</span>
          </li>

          <li
            title="Add Product"
            className={active === "/farmer/add-product" ? "active" : ""}
            onClick={() => navigate("/farmer/add-product")}
          >
            ➕ <span>Add Product</span>
          </li>

          <li
            title="Orders"
            className={active === "/farmer/orders" ? "active" : ""}
            onClick={() => navigate("/farmer/orders")}
          >
            📦 <span>Orders</span>
          </li>
          

          <li
  title="Notifications"
  className={active === "/farmer/notifications" ? "active" : ""}
  onClick={() => navigate("/farmer/notifications")}
>
  🔔 <span>Notifications</span>
 
</li>


          <li
            title="Feedback"
            className={active === "/farmer/feedback" ? "active" : ""}
            onClick={() => navigate("/farmer/feedback")}
          >
            ⭐ <span>Feedback</span>
          </li>

          <li
            title="UploadDocument"
            className={active === "/farmer/documents" ? "active" : ""}
            onClick={() => navigate("/farmer/documents")}
          >
            📄 <span>Documents</span>
          </li>

          <li
            title="Profile"
            className={active === "/farmer/profile" ? "active" : ""}
            onClick={() => navigate("/farmer/profile")}
          >
            👤 <span>Profile</span>

            
          </li>

          <li onClick={() => navigate("/farmer/help")}>
            ? <span>Help</span>
          </li>
        </ul>

        <button className="logout-btn" onClick={handleLogout}>
          <span className="logout-text">Logout</span>
        </button>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <Outlet context={{ userId: localStorage.getItem("farmerId"), role: 'FARMER' }} />
      </main>
    </div>
  );
}

export default FarmerLayout;
