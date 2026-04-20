import { useState, useEffect } from "react";
import { getNotifications, markNotificationRead } from "../services/AdminService";

export function useNotifications(userId) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNotifications = async () => {
    if (!userId) return;
    try {
      setLoading(true);
      const data = await getNotifications(userId);
      setNotifications(data || []);
      setError(null);
    } catch (err) {
      setError(err.message || "Failed to fetch notifications");
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await markNotificationRead(notificationId);
      setNotifications(prev =>
        prev.map(n => n.id === notificationId ? { ...n, status: "READ" } : n)
      );
    } catch (err) {
      console.error("Failed to mark notification as read:", err);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [userId]);

  const unreadCount = notifications.filter(n => n.status !== "READ").length;

  return { notifications, unreadCount, loading, error, refreshNotifications: fetchNotifications, markAsRead };
}