import { useEffect, useState, useCallback } from "react";
import axios from "axios";

export default function AdminReports() {
  const [tickets, setTickets] = useState([]);
  const [replyText, setReplyText] = useState({});
  const [error, setError] = useState("");

  const [farmersMap, setFarmersMap] = useState({});
  const [retailersMap, setRetailersMap] = useState({});

  const [statusFilter, setStatusFilter] = useState("ALL"); // OPEN | REPLIED | RESOLVED
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [searchTerm, setSearchTerm] = useState("");

  const token = localStorage.getItem("token");

  // ================== LOAD FARMERS & RETAILERS ==================
  const loadUsers = useCallback(async () => {
    try {
      const [farmersRes, retailersRes] = await Promise.all([
        axios.get("http://localhost:8080/admin/farmers", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get("http://localhost:8080/admin/retailers", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      const fMap = {};
      farmersRes.data.forEach((f) => (fMap[f.id] = f.name));
      setFarmersMap(fMap);

      const rMap = {};
      retailersRes.data.forEach((r) => (rMap[r.id] = r.name));
      setRetailersMap(rMap);
    } catch (err) {
      console.error("Failed to load users", err);
    }
  }, [token]);

  // ================== LOAD TICKETS ==================
  const loadTickets = useCallback(async () => {
    try {
      const res = await axios.get(
        "http://localhost:8080/api/support/admin/all",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTickets(res.data);
    } catch (err) {
      console.error(err);
      setError("Unauthorized. Please login as admin.");
    }
  }, [token]);

  // ================== SEND REPLY ==================
  const sendReply = async (ticketId) => {
    try {
      await axios.post(
        "http://localhost:8080/api/support/admin/reply",
        { ticketId, reply: replyText[ticketId] },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReplyText({ ...replyText, [ticketId]: "" });
      loadTickets();
    } catch (err) {
      console.error(err);
      setError("Reply failed.");
    }
  };

  // ================== MARK AS RESOLVED ==================
  const markResolved = async (ticketId) => {
    try {
      await axios.put(
        `http://localhost:8080/api/support/admin/resolve/${ticketId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      loadTickets();
    } catch (err) {
      console.error(err);
      setError("Failed to mark as resolved.");
    }
  };

  // ================== INITIAL LOAD ==================
  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "admin" || !token) {
      setError("Admin not logged in.");
      return;
    }
    loadUsers();
    loadTickets();
  }, [loadUsers, loadTickets, token]);

  // ================== STATUS COLOR ==================
  const getStatusColor = (status) => {
    switch (status) {
      case "OPEN":
        return "#ffc107";
      case "REPLIED":
        return "#17a2b8";
      case "RESOLVED":
        return "#28a745";
      default:
        return "#6c757d";
    }
  };

  // ================== FILTER LOGIC ==================
  const filteredTickets = tickets.filter((t) => {
    const matchesStatus =
      statusFilter === "ALL" || t.status === statusFilter;

    const matchesRole =
      roleFilter === "ALL" ||
      (roleFilter === "FARMER" && t.farmerId) ||
      (roleFilter === "RETAILER" && t.retailerId);

    const senderName = t.farmerId
      ? farmersMap[t.farmerId]
      : retailersMap[t.retailerId];

    const matchesSearch =
      !searchTerm ||
      t.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (senderName || "").toLowerCase().includes(searchTerm.toLowerCase());

    return matchesStatus && matchesRole && matchesSearch;
  });

  // ================== RENDER ==================
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif", maxWidth: 1000, margin: "auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>📩 Admin Reports</h2>

      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

      {/* ================== FILTER BAR ================== */}
      <div style={{ display: "flex", gap: 15, marginBottom: 25, flexWrap: "wrap", justifyContent: "center" }}>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="ALL">All</option>
          <option value="OPEN">Open</option>
          <option value="REPLIED">Replied</option>
          <option value="RESOLVED">Resolved</option>
        </select>

        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="ALL">All Roles</option>
          <option value="FARMER">Farmers</option>
          <option value="RETAILER">Retailers</option>
        </select>

        <input
          type="text"
          placeholder="Search name / subject / message..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: 6, width: 220 }}
        />
      </div>

      {/* ================== TICKETS ================== */}
      <div style={{ display: "grid", gap: 20 }}>
        {filteredTickets.map((t) => {
          const senderName = t.farmerId
            ? farmersMap[t.farmerId] || "Unknown"
            : t.retailerId
            ? retailersMap[t.retailerId] || "Unknown"
            : "Unknown";

          const senderRole = t.farmerId ? "Farmer" : t.retailerId ? "Retailer" : "-";
          const senderIcon = t.farmerId ? "🧑‍🌾" : t.retailerId ? "🏪" : "❔";

          return (
            <div
              key={t.id}
              style={{
                borderRadius: 10,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                padding: 20,
                backgroundColor: "#fff",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <p style={{ margin: 0, fontWeight: "bold" }}>
                  {senderIcon} {senderRole}: {senderName}
                </p>
                <span
                  style={{
                    backgroundColor: getStatusColor(t.status),
                    color: "#fff",
                    padding: "3px 10px",
                    borderRadius: 6,
                    fontWeight: "bold",
                    fontSize: 12,
                  }}
                >
                  {t.status}
                </span>
              </div>

              <p style={{ margin: "5px 0" }}><b>Subject:</b> {t.subject}</p>
              <p style={{ margin: "5px 0", color: "#555" }}><b>Message:</b> {t.message}</p>

              {/* ===== REPLY BOX ===== */}
              {t.status !== "RESOLVED" && (
                <>
                  <textarea
                    placeholder="Type your reply..."
                    value={replyText[t.id] || ""}
                    onChange={(e) => setReplyText({ ...replyText, [t.id]: e.target.value })}
                    style={{
                      width: "100%",
                      padding: 10,
                      borderRadius: 6,
                      border: "1px solid #ccc",
                      marginTop: 10,
                      resize: "vertical",
                      minHeight: 60,
                    }}
                  />

                  <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 10 }}>
                    <button
                      onClick={() => sendReply(t.id)}
                      style={{
                        backgroundColor: "#1976d2",
                        color: "#fff",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: 6,
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      ✉️ Reply
                    </button>

                    <button
                      onClick={() => markResolved(t.id)}
                      style={{
                        backgroundColor: "#28a745",
                        color: "#fff",
                        border: "none",
                        padding: "8px 16px",
                        borderRadius: 6,
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      ✔ Mark Resolved
                    </button>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
