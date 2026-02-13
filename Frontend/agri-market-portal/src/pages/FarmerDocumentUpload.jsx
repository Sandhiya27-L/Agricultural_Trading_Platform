import { useState, useCallback, useEffect } from "react";
import axios from "axios";

export default function FarmerDocumentUpload() {
  const [file, setFile] = useState(null);
  const [docType, setDocType] = useState("Aadhaar");
  const [docs, setDocs] = useState([]);
  const farmerId = localStorage.getItem("farmerId");
  const token = localStorage.getItem("token"); // JWT token

  const BASE_URL = "http://localhost:8080/api/documents";

  const fetchDocs = useCallback(async () => {
    try {
      const res = await axios.get(`${BASE_URL}/farmer/${farmerId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setDocs(res.data);
    } catch (error) {
      console.error("Error fetching documents:", error);
      alert("Failed to fetch documents. Please login again.");
    }
  }, [farmerId, token]);

  useEffect(() => {
    fetchDocs();
  }, [fetchDocs]);

  const uploadDocument = async () => {
    if (!file) return alert("Please select a file");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("documentType", docType);
    formData.append("farmerId", farmerId);

    try {
      await axios.post(`${BASE_URL}/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Uploaded successfully");
      setFile(null);
      fetchDocs();
    } catch (error) {
      console.error("Error uploading document:", error);
      alert("Upload failed. Try again.");
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "auto", padding: 20, fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: 30 }}>📄 Upload Documents</h2>

      {/* Upload Section */}
      <div
        style={{
          display: "flex",
          gap: 15,
          flexWrap: "wrap",
          alignItems: "center",
          marginBottom: 30,
        }}
      >
        <select
          value={docType}
          onChange={(e) => setDocType(e.target.value)}
          style={{
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
            minWidth: 150,
          }}
        >
          <option>Aadhaar</option>
          <option>PAN</option>
          <option>Bank Passbook</option>
        </select>

        <label
          htmlFor="fileInput"
          style={{
            flex: 1,
            padding: 10,
            border: "2px dashed #aaa",
            borderRadius: 6,
            textAlign: "center",
            cursor: "pointer",
            backgroundColor: "#fafafa",
          }}
        >
          {file ? `📁 ${file.name}` : "📂 Choose file or drag here"}
        </label>
        <input
          id="fileInput"
          type="file"
          style={{ display: "none" }}
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          onClick={uploadDocument}
          style={{
            backgroundColor: "#1976d2",
            color: "white",
            border: "none",
            padding: "10px 20px",
            cursor: "pointer",
            borderRadius: 6,
            fontWeight: "bold",
          }}
        >
          ⬆️ Upload
        </button>
      </div>

      {/* Documents List */}
      <h3 style={{ marginBottom: 15 }}>My Documents</h3>
      {docs.length === 0 && <p>No documents uploaded yet.</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 15,
        }}
      >
        {docs.map((d) => (
          <div
            key={d.id}
            style={{
              padding: 15,
              borderRadius: 8,
              boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
              backgroundColor: "white",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div>
              <p style={{ fontWeight: "bold", marginBottom: 5 }}>📝 {d.documentType}</p>
              <p style={{ fontSize: 12, color: "#555" }}>
                Uploaded: {new Date(d.uploadedAt).toLocaleString()}
              </p>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
              <a
                href={`http://localhost:8080/${d.filePath}`}
                target="_blank"
                rel="noreferrer"
                style={{ color: "#1976d2", fontWeight: "bold", textDecoration: "none" }}
              >
                👁️ View
              </a>

              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: 20,
                  color: "white",
                  fontWeight: "bold",
                  fontSize: 12,
                  backgroundColor:
                    d.status === "PENDING"
                      ? "#f0ad4e"
                      : d.status === "APPROVED"
                      ? "#28a745"
                      : "#dc3545",
                }}
              >
                {d.status === "APPROVED" ? "✅ APPROVED" : d.status === "PENDING" ? "⏳ PENDING" : "❌ REJECTED"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
