import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./AdminLayout.css";

function AdminLayout() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className={`admin-container ${collapsed ? "collapsed" : ""}`}>
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="sidebar-header">
          <span className="brand">Agri Market</span>
          <button
            className="toggle-btn"
            onClick={() => setCollapsed(!collapsed)}
          >
            ☰
          </button>
        </div>

        <NavLink to="/admin/dashboard" className="side-link">
          📊 <span className="link-text">Dashboard</span>
        </NavLink>

        <NavLink to="/admin/users" className="side-link">
          👥 <span className="link-text">Users</span>
        </NavLink>

        <NavLink to="/admin/products" className="side-link">
          📦 <span className="link-text">Products</span>
        </NavLink>
        

        <NavLink to="/admin/orders" className="side-link">
          🧾 <span className="link-text">Orders</span>
        </NavLink>

        <NavLink to="/admin/reports" className="side-link">
          🛠 <span className="link-text">Reports</span>
        </NavLink>

        <NavLink to="/admin/documents" className="side-link">
          📄 <span className="link-text">Documents</span>
        </NavLink>
        
      </aside>

      {/* MAIN AREA */}
      <div className="admin-main">
        {/* TOP BAR */}
        <header className="admin-topbar">
          <span>Admin</span>
          <button className="logout-top" onClick={logout}>
            Logout
          </button>
        </header>

        {/* PAGE CONTENT */}
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
