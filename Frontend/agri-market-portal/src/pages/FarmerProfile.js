import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function FarmerProfile() {
  const navigate = useNavigate();
  const farmerId = localStorage.getItem("farmerId");

  const [farmer, setFarmer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!farmerId) {
      navigate("/farmer/login");
      return;
    }

    fetch(`http://localhost:8080/farmers/${farmerId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => setFarmer(data))
      .catch((err) => alert("Error fetching profile: " + err))
      .finally(() => setLoading(false));
  }, [farmerId, navigate]);

  const handleChange = (e) =>
    setFarmer({ ...farmer, [e.target.name]: e.target.value });

  const handleUpdate = async () => {
    try {
      const res = await fetch(`http://localhost:8080/farmers/${farmerId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(farmer),
      });

      if (!res.ok) throw new Error("Update failed");
      alert("Profile updated successfully ✅");
    } catch (err) {
      alert("Update failed ❌");
    }
  };

  if (loading) return <p>Loading profile...</p>;

  return (
    <div className="profile-container">
      <h2>My Profile</h2>

      <input
        name="name"
        value={farmer.name}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        name="email"
        value={farmer.email}
        onChange={handleChange}
        placeholder="Email"
        type="email"
      />
      <input
        name="phone"
        value={farmer.phone}
        onChange={handleChange}
        placeholder="Phone"
      />
      <input
        name="address"
        value={farmer.address}
        onChange={handleChange}
        placeholder="Address"
      />

      <button onClick={handleUpdate}>Update Profile</button>
    </div>
  );
}

export default FarmerProfile;
