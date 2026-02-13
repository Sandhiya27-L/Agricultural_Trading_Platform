import { useEffect, useState } from "react";
import axios from "axios";
import "./Feedback.css";

export default function FarmerFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const farmerId = localStorage.getItem("farmerId");
  const token = localStorage.getItem("token");
  
  useEffect(() => {
    if (!farmerId || !token) {
      setError("You are not logged in. Please login first.");
      setLoading(false);
      return;
    }

    const fetchFeedback = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/orders/feedback/farmer/${farmerId}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setFeedbacks(res.data);
      } catch (err) {
        console.error("Error fetching feedback:", err);
        if (err.response?.status === 401) {
          setError("Unauthorized — please login again.");
          localStorage.clear(); // Clear invalid token
        } else {
          setError("Failed to fetch feedback.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchFeedback();
  }, [farmerId, token]);

  if (loading) return <p className="loading">Loading feedback...</p>;
  if (error) return <p className="error">{error}</p>;
  if (feedbacks.length === 0) return <p>No feedback yet.</p>;

  return (
    <div className="feedback-container">
      <h2>Customer Feedback</h2>
      {feedbacks.map((f) => (
        <div key={f.id} className="feedback-card">
          <h4>{f.product.productName}</h4>
          <p>Retailer: {f.retailer.name}</p>
          <p>{"⭐".repeat(f.rating)} ({f.rating}/5)</p>
          {f.review && <p>"{f.review}"</p>}
        </div>
      ))}
    </div>
  );
}
