import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function RetailerLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch(
        "http://localhost:8080/auth/login/retailer",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid email or password");
        return;
      }

      // ✅ Save login info
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role.toLowerCase());
      localStorage.setItem("retailerId", data.retailerId); // string is fine

      navigate("/retailer/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      setError("Server error. Try again later.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Retailer Login</h2>
        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit} autoComplete="off">
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            required
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            required
          />
          <button type="submit">Login</button>

          <p className="auth-link">
            Don't have an account?{" "}
            <span onClick={() => navigate("/retailer/register")}>
              Register here
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default RetailerLogin;
