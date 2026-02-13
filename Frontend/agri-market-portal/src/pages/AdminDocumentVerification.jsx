import { useEffect, useState, useCallback, useRef } from "react";
import axios from "axios";

export default function AdminDocumentVerification() {
  const [docs, setDocs] = useState([]);
  const [filter, setFilter] = useState("ALL");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const BASE_URL = "http://localhost:8080/api/documents";
  const token = localStorage.getItem("token");

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch documents based on filter
  const fetchDocs = useCallback(async () => {
    try {
      let url;
      if (filter === "ALL") url = `${BASE_URL}/admin/all`;
      else if (filter === "PENDING") url = `${BASE_URL}/admin/pending`;
      else url = `${BASE_URL}/admin/all`; // APPROVED/REJECTED filtered frontend

      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const filteredData =
        filter === "ALL" || filter === "PENDING"
          ? res.data
          : res.data.filter((d) => d.status === filter);

      setDocs(filteredData);
    } catch (error) {
      console.error("Error fetching documents:", error);
    }
  }, [BASE_URL, token, filter]);

  useEffect(() => {
    fetchDocs();
  }, [fetchDocs]);

  // Approve / Reject
  const verify = async (id, status) => {
    try {
      await axios.put(
        `${BASE_URL}/admin/verify/${id}?status=${status}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchDocs();
    } catch (error) {
      console.error("Error verifying document:", error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "APPROVED":
        return "#28a745";
      case "REJECTED":
        return "#dc3545";
      case "PENDING":
      default:
        return "#ffc107";
    }
  };

  const filters = ["ALL", "PENDING", "APPROVED", "REJECTED"];

  return (
    <div style={{ maxWidth: 1000, margin: "auto", padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>🛠️ Document Verification</h2>

      {/* Filter Dropdown */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 30, position: "relative" }} ref={dropdownRef}>
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          style={{
            padding: "8px 16px",
            borderRadius: 6,
            border: "1px solid #ccc",
            backgroundColor: "#fff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontWeight: "bold",
          }}
        >
          🔽 Filter: {filter.charAt(0) + filter.slice(1).toLowerCase()}
        </button>

        {dropdownOpen && (
          <div
            style={{
              position: "absolute",
              top: 40,
              backgroundColor: "#fff",
              border: "1px solid #ccc",
              borderRadius: 6,
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              zIndex: 100,
            }}
          >
            {filters.map((f) => (
              <div
                key={f}
                onClick={() => {
                  setFilter(f);
                  setDropdownOpen(false);
                }}
                style={{
                  padding: "8px 16px",
                  cursor: "pointer",
                  backgroundColor: filter === f ? "#e3f2fd" : "#fff",
                  fontWeight: filter === f ? "bold" : "normal",
                  borderBottom: "1px solid #eee",
                }}
              >
                {f.charAt(0) + f.slice(1).toLowerCase()}
              </div>
            ))}
          </div>
        )}
      </div>

      {docs.length === 0 && <p style={{ textAlign: "center" }}>No documents found for this filter.</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: 20,
        }}
      >
        {docs.map((d) => (
          <div
            key={d.id}
            style={{
              padding: 15,
              borderRadius: 10,
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              backgroundColor: "#fff",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <p style={{ fontWeight: "bold", margin: 0 }}>👨‍🌾 Farmer ID: {d.farmerId}</p>
                <span
                  style={{
                    backgroundColor: getStatusColor(d.status),
                    color: "#fff",
                    padding: "2px 8px",
                    borderRadius: 5,
                    fontWeight: "bold",
                    fontSize: 12,
                  }}
                >
                  {d.status}
                </span>
              </div>
              <p style={{ margin: "5px 0" }}>📝 Document: {d.documentType}</p>
              <p style={{ fontSize: 12, color: "#555" }}>
                Uploaded: {new Date(d.uploadedAt).toLocaleString()}
              </p>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <a
                href={`http://localhost:8080/${d.filePath.replace(/\\/g, "/")}`}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#1976d2",
                  fontWeight: "bold",
                  textDecoration: "none",
                  fontSize: 14,
                }}
              >
                👁️ View
              </a>

              <div style={{ display: "flex", gap: 10 }}>
                {d.status === "PENDING" && (
                  <>
                    <button
                      onClick={() => verify(d.id, "APPROVED")}
                      style={{
                        backgroundColor: "#28a745",
                        color: "#fff",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: 6,
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      ✅ Approve
                    </button>

                    <button
                      onClick={() => verify(d.id, "REJECTED")}
                      style={{
                        backgroundColor: "#dc3545",
                        color: "#fff",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: 6,
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      ❌ Reject
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
