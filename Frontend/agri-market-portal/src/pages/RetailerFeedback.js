import { useEffect, useState } from "react";
import axios from "axios";
import "./Feedback.css";

export default function RetailerFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const retailerId = localStorage.getItem("retailerId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchFeedback = async () => {
      const res = await axios.get(
        `http://localhost:8080/orders/feedback/retailer/${retailerId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setFeedbacks(res.data);
    };
    fetchFeedback();
  }, [retailerId, token]);

  return (
    <div className="feedback-container">
      <h2>My Feedback</h2>
      {feedbacks.map((f) => (
        <div key={f.id} className="feedback-card">
          <h4>{f.product.productName}</h4>
          <p>Farmer: {f.farmer.name}</p>
          <p>{"⭐".repeat(f.rating)} ({f.rating}/5)</p>
          <p>{f.review}</p>
        </div>
      ))}
    </div>
  );
}
