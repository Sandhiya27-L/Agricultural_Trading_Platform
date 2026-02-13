import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "./HelpPage.css"; 

export default function HelpPage({ role }) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [tickets, setTickets] = useState([]);

  const normalizedRole = role?.toLowerCase(); // ✅ FIX
  const userId =
    normalizedRole === "farmer"
      ? localStorage.getItem("farmerId")
      : localStorage.getItem("retailerId");

  const token = localStorage.getItem("token");

  const loadTickets = useCallback(async () => {
    if (!userId || !normalizedRole) return;

    try {
      const res = await axios.get(
        `http://localhost:8080/api/support/${normalizedRole}/${userId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const ticketsData = res.data;

      const ticketsWithReplies = await Promise.all(
        ticketsData.map(async (t) => {
          try {
            const repliesRes = await axios.get(
              `http://localhost:8080/api/support/replies/${t.id}`,
              { headers: { Authorization: `Bearer ${token}` } }
            );
            return { ...t, replies: repliesRes.data };
          } catch {
            return { ...t, replies: [] };
          }
        })
      );

      setTickets(ticketsWithReplies);
    } catch (err) {
      console.error("Failed to load tickets", err);
    }
  }, [normalizedRole, userId, token]);

  const submitTicket = async () => {
    try {
      await axios.post(
        `http://localhost:8080/api/support/${normalizedRole}/create`,
        {
          subject,
          message,
          farmerId: normalizedRole === "farmer" ? userId : null,
          retailerId: normalizedRole === "retailer" ? userId : null,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSubject("");
      setMessage("");
      loadTickets();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  return (
    <div className="help-container">
      <h2>Help & Support</h2>

      <input
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />
      <br /><br />

      <textarea
        placeholder="Describe your issue..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <br /><br />

      <button onClick={submitTicket}>Submit Issue</button>

      <h3>Your Issues</h3>

      {tickets.length === 0 && <p>No issues submitted yet.</p>} {/* ✅ */}

      {tickets.map((t) => (
        <div key={t.id} className="ticket-card">
          <b>{t.subject}</b>
          <p>{t.message}</p>

          <p>
            Status:{" "}
            <span
              className={`ticket-status ${
                t.status === "REPLIED"
                  ? "status-replied"
                  : t.status === "PENDING"
                  ? "status-pending"
                  : "status-other"
              }`}
            >
              {t.status}
            </span>
          </p>

          {t.replies?.length > 0 ? (
            <div className="replies-container">
              <b>Admin Replies:</b>
              {t.replies.map((r) => (
                <div key={r.id} className="reply-item">
                  <p>
                    <i>{new Date(r.repliedAt).toLocaleString()}</i>: {r.reply}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p>No replies yet</p>
          )}
        </div>
      ))}
    </div>
  );
}
