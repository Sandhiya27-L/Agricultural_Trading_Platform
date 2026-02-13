import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

function FarmerLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    console.log("LOGIN REQUEST:", form);

    try {
      const response = await fetch("http://localhost:8080/auth/login/farmer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      console.log("LOGIN RESPONSE:", data);

      if (!response.ok) {
        setError(data.message || "Invalid email or password");
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role.toLowerCase());
      localStorage.setItem("farmerId", data.farmerId); // ✅ REQUIRED
      
      // ✅ NAVIGATE ONLY ON SUCCESS
      navigate("/farmer/dashboard");
    } catch {
      setError("Server error. Try again later.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Farmer Login</h2>
        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit} autoComplete="off">
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit">Login</button>

          <p className="auth-link">
            Don't have an account?{" "}
            <span onClick={() => navigate("/farmer/register")}>
              Register here
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default FarmerLogin;
