import React, { useEffect, useState } from "react";
import {
  getFarmerNotifications,
  getRetailerNotifications,
  markAsRead,
} from "./notificationApi";
import { useOutletContext } from "react-router-dom";
import "./Notifications.css";

export default function NotificationsPage() {
  const { userId, role } = useOutletContext();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res =
        role === "FARMER"
          ? await getFarmerNotifications(userId)
          : await getRetailerNotifications(userId);
      setNotifications(res.data || []);
    };
    load();
  }, [userId, role]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleRead = async (id) => {
    await markAsRead(id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const getIcon = (msg) => {
    if (msg.toLowerCase().includes("order")) return "📦";
    if (msg.toLowerCase().includes("verified")) return "✅";
    if (msg.toLowerCase().includes("welcome")) return "🎉";
    return "🔔";
  };

  return (
    <div className="notif-wrapper">
      <div className="notif-card-container">
        <div className="notif-header">
          <h2>🔔 Notifications</h2>
          <span className="notif-count">{unreadCount} unread</span>
        </div>

        {notifications.length === 0 && (
          <div className="notif-empty">No notifications yet</div>
        )}

        <div className="notif-list">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`notif-item ${!n.read ? "unread" : ""}`}
              onClick={() => handleRead(n.id)}
            >
              <div className="notif-icon">{getIcon(n.message)}</div>

              <div className="notif-content">
                <div className="notif-message">{n.message}</div>
                <div className="notif-time">
                  {new Date(n.createdAt).toLocaleString()}
                </div>
              </div>

              {!n.read && <div className="notif-dot" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
