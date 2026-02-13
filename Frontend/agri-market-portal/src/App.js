import { Routes, Route } from "react-router-dom";

import FarmerLogin from "./pages/auth/FarmerLogin.js";
import FarmerRegister from "./pages/auth/FarmerRegister.js";
import RetailerLogin from "./pages/auth/RetailerLogin.js";
import RetailerRegister from "./pages/auth/RetailerRegister.js";
import AdminLogin from "./pages/auth/AdminLogin";

import FarmerLayout from "./pages/FarmerLayout.js";
import FarmerDashboard from "./pages/FarmerDashboard.js";
import AddProduct from "./pages/AddProduct.js";
import MyProducts from "./pages/MyProducts";
import EditProduct from "./pages/EditProduct";
import FarmerOrders from "./pages/FarmerOrders";
import HelpPage from "./pages/HelpPage";
import FarmerDocumentUpload from "./pages/FarmerDocumentUpload";
import Notifications from "./pages/Notifications";


import FarmerFeedback from "./pages/FarmerFeedback.js";
import FarmerProfile from "./pages/FarmerProfile";

import RetailerLayout from "./pages/RetailerLayout.js"; // ✅ ADD THIS
import RetailerDashboard from "./pages/RetailerDashboard.js";
import BrowseProducts from "./pages/BrowseProducts";
import Cart from "./pages/Cart";
import Orders from "./pages/MyOrders.js";
import RetailerFeedback from "./pages/RetailerFeedback.js";
import RetailerProfile from "./pages/RetailerProfile";

import AdminLayout from "./pages/AdminLayout.js";
import AdminDashboard from "./pages/AdminDashboard.js";
import Users from "./pages/Users";
import AdminProducts from "./pages/AdminProducts";
import AdminOrders from "./pages/AdminOrders";
import AdminReports from "./pages/AdminReports";
import AdminDocumentVerification from "./pages/AdminDocumentVerification";


import Home from "./pages/Home.js";
import ProtectedRoute from "./components/ProtectedRoute.js";

function App() {
  return (
    <Routes>
      {/* HOME */}
      <Route path="/" element={<Home />} />

      {/* AUTH */}
      <Route path="/farmer/login" element={<FarmerLogin />} />
      <Route path="/farmer/register" element={<FarmerRegister />} />
      <Route path="/retailer/login" element={<RetailerLogin />} />
      <Route path="/retailer/register" element={<RetailerRegister />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* FARMER ROUTES */}
      <Route
        path="/farmer"
        element={
          <ProtectedRoute role="farmer">
            <FarmerLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<FarmerDashboard />} />
        <Route path="my-products" element={<MyProducts />} />
        <Route path="/farmer/edit-product/:productId" element={<EditProduct />} />
        <Route path="add-product" element={<AddProduct />} />
        <Route path="orders" element={<FarmerOrders />} />
        <Route path="/farmer/feedback" element={<FarmerFeedback />} />
        <Route path="/farmer/documents" element={<FarmerDocumentUpload />} />
        <Route path="profile" element={<FarmerProfile />} />
        <Route path="/farmer/notifications" element={<Notifications />} />
        <Route path="/farmer/help" element={<HelpPage role="farmer" />} />

      </Route>

      {/* ✅ RETAILER ROUTES WITH LAYOUT */}
      <Route
        path="/retailer"
        element={
          <ProtectedRoute role="retailer">
            <RetailerLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<RetailerDashboard />} />
        <Route path="browse-products" element={<BrowseProducts />} />
        <Route path="cart" element={<Cart />} />
        <Route path="orders" element={<Orders />} />
        <Route path="/retailer/feedback" element={<RetailerFeedback />} />
        <Route path="profile" element={<RetailerProfile />} />
        <Route path="/retailer/notifications" element={<Notifications />} />
        <Route path="/retailer/help" element={<HelpPage role="retailer" />} />


      </Route>

      {/* ADMIN ROUTES */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute role="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/reports" element={<AdminReports />} />
        <Route path="/admin/documents" element={<AdminDocumentVerification />} />
      </Route>
    </Routes>
  );
}

export default App;
