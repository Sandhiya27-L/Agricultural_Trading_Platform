import { useEffect, useState } from "react";
import "./Users.css";

function Users() {
  const [farmers, setFarmers] = useState([]);
  const [retailers, setRetailers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchFarmers();
    fetchRetailers();
  }, []);

  // ================== FETCH FARMERS ==================
  const fetchFarmers = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:8080/admin/farmers", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) throw new Error("Failed to fetch farmers");
    const data = await res.json();
    setFarmers(data);
  } catch (error) {
    console.error("Error fetching farmers", error);
    setFarmers([]);
    setError("Failed to load farmers: " + error.message);
  }
};

const fetchRetailers = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:8080/admin/retailers", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    if (!res.ok) throw new Error("Failed to fetch retailers");
    const data = await res.json();
    setRetailers(data);
  } catch (error) {
    console.error("Error fetching retailers", error);
    setRetailers([]);
    setError("Failed to load retailers: " + error.message);
  }
};


  // ================== DELETE FARMER ==================
  const deleteFarmer = async (id) => {
    if (!window.confirm("Are you sure you want to delete this farmer?")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:8080/admin/farmer/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 200) {
        setFarmers(farmers.filter((f) => f.id !== id));
        alert("Farmer deleted successfully");
      } else {
        const message = await res.text();
        alert(message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete farmer");
    }
  };

  // ================== DELETE RETAILER ==================
  const deleteRetailer = async (id) => {
    if (!window.confirm("Are you sure you want to delete this retailer?")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:8080/admin/retailer/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 200) {
        setRetailers(retailers.filter((r) => r.id !== id));
        alert("Retailer deleted successfully");
      } else {
        const message = await res.text();
        alert(message);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete retailer");
    }
  };

  return (
    <div className="users-container">
      {error && <p className="error">{error}</p>}

      {/* ================== FARMERS TABLE ================== */}
      <h2>Farmers</h2>
      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {farmers.length === 0 ? (
            <tr>
              <td colSpan="4">No Farmers Found</td>
            </tr>
          ) : (
            farmers.map((f) => (
              <tr key={f.id}>
                <td>{f.id}</td>
                <td>{f.name}</td>
                <td>{f.email}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteFarmer(f.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* ================== RETAILERS TABLE ================== */}
      <h2 style={{ marginTop: "40px" }}>Retailers</h2>
      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {retailers.length === 0 ? (
            <tr>
              <td colSpan="4">No Retailers Found</td>
            </tr>
          ) : (
            retailers.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.name}</td>
                <td>{r.email}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteRetailer(r.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Users;
