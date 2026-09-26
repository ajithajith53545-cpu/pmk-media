"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

interface NotificationItem {
  id: number;
  title: string;
  message?: string;
  type?: string;
  link?: string;
  is_read: boolean;
  created_at: string;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNotifications() {
      const { data, error } = await supabase
        .from("notifications")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Notifications error:", error);
      } else {
        setNotifications(data || []);
      }

      setLoading(false);
    }

    loadNotifications();
  }, []);

  return (
    <main className="notifications-page">
      <div className="notifications-container">

        <Link href="/" className="notifications-back">
          ← Back to Home
        </Link>

        <div className="notifications-header">
          <div>
            <span className="notifications-label">
              UPDATES
            </span>

            <h1>🔔 Notifications</h1>

            <p>
              Stay updated with the latest news and events.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="notifications-empty">
            <h2>Loading notifications...</h2>
          </div>
        ) : notifications.length === 0 ? (
          <div className="notifications-empty">
            <div className="empty-icon">🔔</div>
            <h2>No notifications</h2>
            <p>
              You don&apos;t have any notifications yet.
            </p>
          </div>
        ) : (
          <div className="notifications-list">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`notification-card ${
                  notification.is_read
                    ? "notification-read"
                    : "notification-unread"
                }`}
              >
                <div className="notification-icon">
                  🔔
                </div>

                <div className="notification-content">
                  <h2>{notification.title}</h2>

                  {notification.message && (
                    <p>{notification.message}</p>
                  )}

                  <span className="notification-date">
                    {new Date(
                      notification.created_at
                    ).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>

                  {notification.link && (
                    <Link
                      href={notification.link}
                      className="notification-link"
                    >
                      View →
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}