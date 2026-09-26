"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams } from "next/navigation";
import { supabase } from "../../../lib/supabase";

type EventData = {
  id: string | number;
  title: string;
  description: string | null;
  image_url: string | null;
  event_date: string | null;
  event_time: string | null;
  location: string | null;
  category: string | null;
};

export default function EventDetailsPage() {
  const params = useParams();
  const id = params?.id as string;

  const [event, setEvent] = useState<EventData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;

    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError("");

        const { data, error } = await supabase
          .from("events")
          .select("*")
          .eq("id", id)
          .single();

        if (error) {
          throw error;
        }

        setEvent(data as EventData);
      } catch (err) {
        console.error("Event fetch error:", err);
        setError("Event details load panna mudiyala.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  const formatDate = (date: string | null) => {
    if (!date) return "Date not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <main className="event-details-page">
        <div className="event-details-container">
          <div className="event-details-card">
            <div className="event-details-content">
              <h2>Loading event...</h2>
              <p className="event-details-description">
                Please wait while event details are loading.
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error || !event) {
    return (
      <main className="event-details-page">
        <div className="event-details-container">
          <Link href="/events" className="event-back-button">
            ← Back to Events
          </Link>

          <div className="event-details-card">
            <div className="event-details-content">
              <h2>Event Not Found</h2>

              <p className="event-details-description">
                {error || "This event does not exist."}
              </p>

              <div className="event-details-actions">
                <Link
                  href="/events"
                  className="event-action-button event-action-primary"
                >
                  View All Events
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="event-details-page">
      <div className="event-details-container">

        <Link href="/events" className="event-back-button">
          ← Back to Events
        </Link>

        <article className="event-details-card">

          {/* Event Image */}
          <div className="event-details-image">
            {event.image_url ? (
              <Image
                src={event.image_url}
                alt={event.title || "Event"}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <div className="event-image-placeholder">
                📅
              </div>
            )}

            {event.category && (
              <span className="event-details-category">
                {event.category}
              </span>
            )}
          </div>

          {/* Event Content */}
          <div className="event-details-content">

            <h1 className="event-details-title">
              {event.title}
            </h1>

            {event.description && (
              <p className="event-details-description">
                {event.description}
              </p>
            )}

            {/* Event Information */}
            <div className="event-details-info">

              <div className="event-info-item">
                <span className="event-info-label">
                  Date
                </span>

                <span className="event-info-value">
                  📅 {formatDate(event.event_date)}
                </span>
              </div>

              <div className="event-info-item">
                <span className="event-info-label">
                  Time
                </span>

                <span className="event-info-value">
                  🕐 {event.event_time || "Time not available"}
                </span>
              </div>

              <div className="event-info-item">
                <span className="event-info-label">
                  Location
                </span>

                <span className="event-info-value">
                  📍 {event.location || "Location not available"}
                </span>
              </div>

              <div className="event-info-item">
                <span className="event-info-label">
                  Category
                </span>

                <span className="event-info-value">
                  🏷️ {event.category || "General"}
                </span>
              </div>

            </div>

            {/* About Event */}
            {event.description && (
              <section className="event-description-section">
                <h2>About This Event</h2>

                <p>
                  {event.description}
                </p>
              </section>
            )}

            {/* Buttons */}
            <div className="event-details-actions">

              <Link
  href="/events"
  className="event-action-button event-action-primary"
>
  ← All Events
</Link>

              {event.location && (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    event.location
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="event-action-button event-action-secondary"
                >
                  📍 View Location
                </a>
              )}

            </div>

          </div>
        </article>
      </div>
    </main>
  );
}