import { useEffect, useState } from "react";
import axios from "axios";
import "./MyOrders.css";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const retailerId = localStorage.getItem("retailerId");
  const token = localStorage.getItem("token");

  const [ratingMap, setRatingMap] = useState({});
  const [reviewMap, setReviewMap] = useState({});
  const [feedbackMode, setFeedbackMode] = useState({});
  const [submittedFeedback, setSubmittedFeedback] = useState({});
  const [showTracking, setShowTracking] = useState({});

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/orders/retailer/${retailerId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setOrders(res.data);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [retailerId, token]);

  const submitRating = async (orderId) => {
    if (!ratingMap[orderId]) {
      alert("Please select a rating first");
      return;
    }

    try {
      await axios.put(
        `http://localhost:8080/orders/${orderId}/rating`,
        {
          rating: Number(ratingMap[orderId]),
          review: reviewMap[orderId] || "",
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Feedback submitted!");
      setSubmittedFeedback({ ...submittedFeedback, [orderId]: true });
      setFeedbackMode({ ...feedbackMode, [orderId]: false });
    } catch (err) {
      console.error("Rating error:", err.response || err);
      alert(
        err.response?.status === 401
          ? "Unauthorized — please login again"
          : "Failed to submit rating"
      );
    }
  };

  const statusOptions = ["Placed", "Confirmed", "Processing", "Shipping", "Delivered"];

  const statusIcons = {
    Placed: "📦",
    Confirmed: "✅",
    Processing: "⚙️",
    Shipping: "🚚",
    Delivered: "🏠",
  };

  const getStepIndex = (status) => statusOptions.indexOf(status);

  if (loading) return <p className="loading">Loading orders...</p>;
  if (orders.length === 0) return <p className="no-orders">No orders found</p>;

  return (
    <div className="Myorders-container">
      {orders.map((order) => (
        <div className="order-card-modern" key={order.id}>
          {/* ---------- HEADER ---------- */}
          <div className="order-header-modern">
            <div>
              <h3>Order #{order.orderId}</h3>
              <p>👨‍🌾 Farmer: {order.farmer.name}</p>
            </div>
            <span className={`status-badge ${order.status.toLowerCase()}`}>
              {order.status}
            </span>
          </div>

          {/* ---------- BODY ---------- */}
          <div className="order-body-modern">
            <img
              src={`http://localhost:8080${order.product.imageUrl}`}
              alt={order.product.productName}
              className="product-img-modern"
            />

            <div className="product-info-modern">
              <p><strong>{order.product.productName}</strong></p>
              <p className="muted">Category: {order.product.category}</p>

              <div className="price-row">
                <span>₹{order.price}</span>
                <span>× {order.quantity}</span>
                <span className="total">₹{order.totalAmount}</span>
              </div>

              <div className="order-actions">
                <button
                  className="track-btn-modern"
                  onClick={() =>
                    setShowTracking({
                      ...showTracking,
                      [order.id]: !showTracking[order.id],
                    })
                  }
                >
                  🚚 Track
                </button>

                {order.status === "Delivered" &&
                  !submittedFeedback[order.id] &&
                  !order.rating && (
                    <button
                      className="feedback-btn-modern"
                      onClick={() =>
                        setFeedbackMode({
                          ...feedbackMode,
                          [order.id]: true,
                        })
                      }
                    >
                      ⭐ Give Feedback
                    </button>
                  )}
              </div>
            </div>
          </div>

          {/* ---------- TRACKER ---------- */}
          {showTracking[order.id] && (
            <div className="order-tracker-modern">
              {statusOptions.map((step, index) => {
                const active = index <= getStepIndex(order.status);
                const completed = index < getStepIndex(order.status);

                return (
                  <div className="tracker-step-modern" key={step}>
                    <div
                      className={`tracker-circle-modern ${
                        active ? "active" : ""
                      }`}
                    >
                      {statusIcons[step]}
                    </div>

                    {index < statusOptions.length - 1 && (
                      <div
                        className={`tracker-line-modern ${
                          completed ? "active" : ""
                        }`}
                      />
                    )}

                    <span
                      className={`tracker-label-modern ${
                        active ? "active" : ""
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {/* ---------- FEEDBACK SECTION ---------- */}
          {feedbackMode[order.id] && (
            <div className="feedback-box-modern">
              <select
                value={ratingMap[order.id] || ""}
                onChange={(e) =>
                  setRatingMap({ ...ratingMap, [order.id]: e.target.value })
                }
              >
                <option value="">Rate this order</option>
                <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                <option value="4">⭐⭐⭐⭐ Good</option>
                <option value="3">⭐⭐⭐ Average</option>
                <option value="2">⭐⭐ Poor</option>
                <option value="1">⭐ Very Bad</option>
              </select>

              <textarea
                placeholder="Write a short review (optional)"
                value={reviewMap[order.id] || ""}
                onChange={(e) =>
                  setReviewMap({ ...reviewMap, [order.id]: e.target.value })
                }
              />

              <button onClick={() => submitRating(order.id)}>
                Submit Feedback
              </button>
            </div>
          )}

          {submittedFeedback[order.id] && (
            <div className="feedback-done">✅ Feedback submitted</div>
          )}
        </div>
      ))}
    </div>
  );
}
