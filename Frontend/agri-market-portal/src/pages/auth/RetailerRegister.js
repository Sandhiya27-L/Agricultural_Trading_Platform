import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function RetailerRegister() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    address: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate(); // ✅ ADD

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const response = await fetch(
        "http://localhost:8080/auth/register/retailer",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error);
        return;
      }

      setMessage("Registration successful! Redirecting to login...");
      setForm({ name: "", email: "", password: "", phone: "", address: "" });

      // ✅ NAVIGATE TO LOGIN
      setTimeout(() => {
        navigate("/retailer/login");
      }, 1500);

    } catch (err) {
      setError("Server error. Try again later.");
    }
  };

  return (
    <div className="auth-page">
    <div className="auth-container">
      <h2>Retailer Registration</h2>

      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name"
          value={form.name} onChange={handleChange} required />

        <input name="email" placeholder="Email"
          value={form.email} onChange={handleChange} required />

        <input type="password" name="password" placeholder="Password"
          value={form.password} onChange={handleChange} required />

        <input name="phone" placeholder="Phone"
          value={form.phone} onChange={handleChange} />

        <input name="address" placeholder="Address"
          value={form.address} onChange={handleChange} />

        <button type="submit">Register</button>

        <p className="auth-link">
            Already have an account?{" "}
            <span onClick={() => navigate("/retailer/login")}>Login here</span>
          </p>
      </form>
    </div>
    </div>
  );
}

export default RetailerRegister;
