import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

function RetailerProfile() {
  const navigate = useNavigate();
  const retailerId = localStorage.getItem("retailerId");

  const [retailer, setRetailer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!retailerId) {
      navigate("/retailer/login");
      return;
    }

    fetch(`http://localhost:8080/retailers/${retailerId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => setRetailer(data))
      .catch((err) => alert("Error fetching profile: " + err))
      .finally(() => setLoading(false));
  }, [retailerId, navigate]);

  const handleChange = (e) =>
    setRetailer({ ...retailer, [e.target.name]: e.target.value });

  const handleUpdate = async () => {
    try {
      const res = await fetch(
        `http://localhost:8080/retailers/${retailerId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(retailer),
        }
      );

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
        value={retailer.name}
        onChange={handleChange}
        placeholder="Name"
      />
      <input
        name="email"
        value={retailer.email}
        onChange={handleChange}
        placeholder="Email"
        type="email"
      />
      <input
        name="phone"
        value={retailer.phone}
        onChange={handleChange}
        placeholder="Phone"
      />
      <input
        name="address"
        value={retailer.address}
        onChange={handleChange}
        placeholder="Address"
      />

      <button onClick={handleUpdate}>Update Profile</button>
    </div>
  );
}

export default RetailerProfile;
