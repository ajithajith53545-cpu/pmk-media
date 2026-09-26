"use client";

/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { supabase } from "@/lib/supabase";

interface NewsItem {
  id: number | string;
  title: string;
  tamil_title?: string;
  description?: string;
  tamil_description?: string;
  category: string;
  image_url?: string;
  status?: string;
  author_name?: string;
  created_at?: string;
}

interface EventItem {
  id: number | string;
  title: string;
  tamil_title?: string;
  description?: string;
  tamil_description?: string;
  event_date: string;
  event_time?: string;
  location?: string;
  image_url?: string;
  status?: string;
  created_at?: string;
}

export default function AdminPage() {
  /* =========================
     LOGIN
  ========================= */

  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  /* =========================
     NEWS
  ========================= */

  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [editingNewsId, setEditingNewsId] = useState<
    number | string | null
  >(null);

  const [newsTitle, setNewsTitle] = useState("");
  const [newsTamilTitle, setNewsTamilTitle] = useState("");
  const [newsDescription, setNewsDescription] = useState("");
  const [newsTamilDescription, setNewsTamilDescription] = useState("");
  const [newsCategory, setNewsCategory] = useState("Political News");
  const [newsImageUrl, setNewsImageUrl] = useState("");
  const [newsAuthor, setNewsAuthor] = useState("PMK Media");
  const [newsStatus, setNewsStatus] = useState("published");
  const [newsImage, setNewsImage] = useState<File | null>(null);
  const [uploadingNewsImage, setUploadingNewsImage] = useState(false);

  /* =========================
     EVENTS
  ========================= */

  const [events, setEvents] = useState<EventItem[]>([]);
  const [editingEventId, setEditingEventId] = useState<
    number | string | null
  >(null);

  const [eventTitle, setEventTitle] = useState("");
  const [eventTamilTitle, setEventTamilTitle] = useState("");
  const [eventDescription, setEventDescription] = useState("");
  const [eventTamilDescription, setEventTamilDescription] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [eventImageUrl, setEventImageUrl] = useState("");
  const [eventStatus, setEventStatus] = useState("published");
  const [eventImage, setEventImage] = useState<File | null>(null);
  const [uploadingEventImage, setUploadingEventImage] = useState(false);
  const [showEventForm, setShowEventForm] = useState(false);

  /* =========================
     LOAD NEWS
  ========================= */

  async function loadNews() {
    const { data, error } = await supabase
      .from("news")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("News loading error:", error);
      return;
    }

    setNewsItems(data || []);
  }

  /* =========================
     LOAD EVENTS
  ========================= */

  async function loadEvents() {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("event_date", { ascending: true });

    if (error) {
      console.error("Events loading error:", error);
      return;
    }

    setEvents(data || []);
  }

  /* =========================
     LOGIN
  ========================= */

  async function login(e: React.FormEvent) {
    e.preventDefault();

    if (username === "admin" && password === "pmk123") {
      setLoggedIn(true);

      await loadNews();
      await loadEvents();
    } else {
      alert("Invalid demo login");
    }
  }

  /* =========================
     NEWS FORM
  ========================= */

  function clearNewsForm() {
    setEditingNewsId(null);
    setNewsTitle("");
    setNewsTamilTitle("");
    setNewsDescription("");
    setNewsTamilDescription("");
    setNewsCategory("Political News");
    setNewsImageUrl("");
    setNewsAuthor("PMK Media");
    setNewsStatus("published");
    setNewsImage(null);
  }

  async function uploadNewsImage() {
    if (!newsImage) return newsImageUrl;

    setUploadingNewsImage(true);

    try {
      const ext = newsImage.name.split(".").pop();
      const filePath = `news/${Date.now()}.${ext}`;

      const { error } = await supabase.storage
        .from("news-images")
        .upload(filePath, newsImage);

      if (error) {
        alert(error.message);
        return "";
      }

      const { data } = supabase.storage
        .from("news-images")
        .getPublicUrl(filePath);

      return data.publicUrl;
    } finally {
      setUploadingNewsImage(false);
    }
  }

  async function addNews(e: React.FormEvent) {
    e.preventDefault();

    if (!newsTitle || !newsTamilTitle || !newsCategory) {
      alert("Please fill required fields");
      return;
    }

    const imageUrl = await uploadNewsImage();

    const { error } = await supabase.from("news").insert({
      title: newsTitle,
      tamil_title: newsTamilTitle,
      description: newsDescription,
      tamil_description: newsTamilDescription,
      category: newsCategory,
      image_url: imageUrl,
      status: newsStatus,
      author_name: newsAuthor,
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert("News added successfully!");
    clearNewsForm();
    loadNews();
  }

  function startEditNews(item: NewsItem) {
    setEditingNewsId(item.id);
    setNewsTitle(item.title || "");
    setNewsTamilTitle(item.tamil_title || "");
    setNewsDescription(item.description || "");
    setNewsTamilDescription(item.tamil_description || "");
    setNewsCategory(item.category || "Political News");
    setNewsImageUrl(item.image_url || "");
    setNewsAuthor(item.author_name || "PMK Media");
    setNewsStatus(item.status || "published");
    setNewsImage(null);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function updateNews(e: React.FormEvent) {
    e.preventDefault();

    if (editingNewsId === null) return;

    let imageUrl = newsImageUrl;

    if (newsImage) {
      imageUrl = await uploadNewsImage();
    }

    const { error } = await supabase
      .from("news")
      .update({
        title: newsTitle,
        tamil_title: newsTamilTitle,
        description: newsDescription,
        tamil_description: newsTamilDescription,
        category: newsCategory,
        image_url: imageUrl,
        status: newsStatus,
        author_name: newsAuthor,
      })
      .eq("id", editingNewsId);

    if (error) {
      alert(error.message);
      return;
    }

    alert("News updated successfully!");
    clearNewsForm();
    loadNews();
  }

  async function deleteNews(id: number | string) {
    if (!confirm("Delete this news?")) return;

    const { error } = await supabase
      .from("news")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    loadNews();
  }

  /* =========================
     EVENT FORM
  ========================= */

  function clearEventForm() {
    setEditingEventId(null);
    setEventTitle("");
    setEventTamilTitle("");
    setEventDescription("");
    setEventTamilDescription("");
    setEventDate("");
    setEventTime("");
    setEventLocation("");
    setEventImageUrl("");
    setEventStatus("published");
    setEventImage(null);
    setShowEventForm(false);
  }

  async function uploadEventImage() {
    if (!eventImage) return eventImageUrl;

    setUploadingEventImage(true);

    try {
      const ext = eventImage.name.split(".").pop();
      const filePath = `events/${Date.now()}.${ext}`;

      const { error } = await supabase.storage
        .from("event-images")
        .upload(filePath, eventImage);

      if (error) {
        alert(error.message);
        return "";
      }

      const { data } = supabase.storage
        .from("event-images")
        .getPublicUrl(filePath);

      return data.publicUrl;
    } finally {
      setUploadingEventImage(false);
    }
  }

  async function addEvent(e: React.FormEvent) {
    e.preventDefault();

    if (
      !eventTitle ||
      !eventTamilTitle ||
      !eventDate ||
      !eventLocation
    ) {
      alert("Please fill required event fields");
      return;
    }

    const imageUrl = await uploadEventImage();

    const { error } = await supabase.from("events").insert({
      title: eventTitle,
      tamil_title: eventTamilTitle,
      description: eventDescription,
      tamil_description: eventTamilDescription,
      event_date: eventDate,
      event_time: eventTime,
      location: eventLocation,
      image_url: imageUrl,
      status: eventStatus,
    });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Event added successfully!");
    clearEventForm();
    loadEvents();
  }

  function startEditEvent(item: EventItem) {
    setEditingEventId(item.id);

    setEventTitle(item.title || "");
    setEventTamilTitle(item.tamil_title || "");
    setEventDescription(item.description || "");
    setEventTamilDescription(item.tamil_description || "");
    setEventDate(item.event_date || "");
    setEventTime(item.event_time || "");
    setEventLocation(item.location || "");
    setEventImageUrl(item.image_url || "");
    setEventStatus(item.status || "published");

    setEventImage(null);
    setShowEventForm(true);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function updateEvent(e: React.FormEvent) {
    e.preventDefault();

    if (editingEventId === null) return;

    let imageUrl = eventImageUrl;

    if (eventImage) {
      imageUrl = await uploadEventImage();
    }

    const { error } = await supabase
      .from("events")
      .update({
        title: eventTitle,
        tamil_title: eventTamilTitle,
        description: eventDescription,
        tamil_description: eventTamilDescription,
        event_date: eventDate,
        event_time: eventTime,
        location: eventLocation,
        image_url: imageUrl,
        status: eventStatus,
      })
      .eq("id", editingEventId);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Event updated successfully!");
    clearEventForm();
    loadEvents();
  }

  async function deleteEvent(id: number | string) {
    if (!confirm("Delete this event?")) return;

    const { error } = await supabase
      .from("events")
      .delete()
      .eq("id", id);

    if (error) {
      alert(error.message);
      return;
    }

    loadEvents();
  }

  /* =========================================================
     LOGIN SCREEN
  ========================================================= */

  if (!loggedIn) {
    return (
      <main className="pmk-admin">

        <div className="admin-orb orb-one" />
        <div className="admin-orb orb-two" />
        <div className="admin-orb orb-three" />

        <div className="admin-login-wrapper">

          <div className="admin-login-card">

            <div className="admin-logo-glow">

              <img
                src="/pmk-logo.png"
                alt="PMK Logo"
                className="admin-login-logo"
              />

            </div>

            <div className="admin-brand">
              <span>PMK MEDIA</span>
              <h1>Admin Portal</h1>
              <p>Content Management System</p>
            </div>

            <form onSubmit={login} className="admin-login-form">

              <div className="admin-input-box">
                <label>Username</label>

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                />
              </div>

              <div className="admin-input-box">
                <label>Password</label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                />
              </div>

              <button className="admin-main-btn">
                <span>LOGIN TO DASHBOARD</span>
                <b>→</b>
              </button>

            </form>

            <div className="demo-login">
              Demo: <b>admin</b> / <b>pmk123</b>
            </div>

          </div>

        </div>

      </main>
    );
  }

  /* =========================================================
     DASHBOARD
  ========================================================= */

  return (
    <main className="pmk-admin dashboard-page">

      <div className="admin-orb orb-one" />
      <div className="admin-orb orb-two" />

      <header className="admin-topbar">

        <div className="admin-top-brand">

          <img
            src="/pmk-logo.png"
            alt="PMK Logo"
            className="admin-top-logo"
          />

          <div>
            <span>PMK MEDIA</span>
            <strong>ADMIN DASHBOARD</strong>
          </div>

        </div>

        <button
          className="logout-btn"
          onClick={() => setLoggedIn(false)}
        >
          Logout
        </button>

      </header>

      <div className="admin-dashboard">

        {/* HERO */}

        <section className="admin-welcome">

          <div>

            <span className="welcome-tag">
              CONTROL CENTER
            </span>

            <h1>
              Welcome to{" "}
              <strong>PMK Media</strong>
            </h1>

            <p>
              Manage news, events, media and website
              content from one place.
            </p>

          </div>

          <div className="welcome-logo">

            <img
              src="/pmk-logo.png"
              alt="PMK Logo"
            />

          </div>

        </section>

        {/* STATS */}

        <section className="stats-grid">

          <div className="stat-card yellow-stat">

            <div className="stat-icon">📰</div>

            <div>
              <span>Total News</span>
              <strong>{newsItems.length}</strong>
            </div>

          </div>

          <div className="stat-card blue-stat">

            <div className="stat-icon">📅</div>

            <div>
              <span>Total Events</span>
              <strong>{events.length}</strong>
            </div>

          </div>

          <div className="stat-card green-stat">

            <div className="stat-icon">📸</div>

            <div>
              <span>Media</span>
              <strong>Gallery</strong>
            </div>

          </div>

          <div className="stat-card purple-stat">

            <div className="stat-icon">🌐</div>

            <div>
              <span>Website</span>
              <strong>Live</strong>
            </div>

          </div>

        </section>

        {/* NEWS */}

        <section className="admin-panel">

          <div className="panel-header">

            <div>
              <span>CONTENT MANAGEMENT</span>
              <h2>
                {editingNewsId !== null
                  ? "Edit News"
                  : "Create News"}
              </h2>
            </div>

            {editingNewsId !== null && (
              <button
                className="cancel-btn"
                onClick={clearNewsForm}
              >
                Cancel
              </button>
            )}

          </div>

          <form
            onSubmit={
              editingNewsId !== null
                ? updateNews
                : addNews
            }
            className="modern-form"
          >

            <div className="form-grid">

              <div className="form-field">
                <label>English Title *</label>

                <input
                  value={newsTitle}
                  onChange={(e) =>
                    setNewsTitle(e.target.value)
                  }
                  placeholder="Enter news title"
                />
              </div>

              <div className="form-field">
                <label>Tamil Title *</label>

                <input
                  value={newsTamilTitle}
                  onChange={(e) =>
                    setNewsTamilTitle(e.target.value)
                  }
                  placeholder="தமிழ் தலைப்பு"
                />
              </div>

            </div>

            <div className="form-grid">

              <div className="form-field">
                <label>English Description</label>

                <textarea
                  value={newsDescription}
                  onChange={(e) =>
                    setNewsDescription(e.target.value)
                  }
                  placeholder="Enter description"
                />
              </div>

              <div className="form-field">
                <label>Tamil Description</label>

                <textarea
                  value={newsTamilDescription}
                  onChange={(e) =>
                    setNewsTamilDescription(e.target.value)
                  }
                  placeholder="தமிழ் விளக்கம்"
                />
              </div>

            </div>

            <div className="form-grid three">

              <div className="form-field">
                <label>Category</label>

                <select
                  value={newsCategory}
                  onChange={(e) =>
                    setNewsCategory(e.target.value)
                  }
                >
                  <option>Political News</option>
                  <option>District News</option>
                  <option>Official Statement</option>
                  <option>Youth & Students</option>
                  <option>Development</option>
                  <option>Press Release</option>
                </select>
              </div>

              <div className="form-field">
                <label>Status</label>

                <select
                  value={newsStatus}
                  onChange={(e) =>
                    setNewsStatus(e.target.value)
                  }
                >
                  <option value="published">
                    Published
                  </option>
                  <option value="draft">
                    Draft
                  </option>
                </select>
              </div>

              <div className="form-field">
                <label>Author</label>

                <input
                  value={newsAuthor}
                  onChange={(e) =>
                    setNewsAuthor(e.target.value)
                  }
                />
              </div>

            </div>

            <div className="upload-box">

              <span>📸</span>

              <div>
                <label>Upload News Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setNewsImage(
                      e.target.files?.[0] || null
                    )
                  }
                />

                {newsImage && (
                  <small>
                    Selected: {newsImage.name}
                  </small>
                )}
              </div>

            </div>

            <button
              type="submit"
              className="save-btn"
              disabled={uploadingNewsImage}
            >
              {uploadingNewsImage
                ? "Uploading..."
                : editingNewsId !== null
                ? "Update News →"
                : "Publish News →"}
            </button>

          </form>

        </section>

        {/* NEWS LIST */}

        <section className="admin-panel">

          <div className="panel-header">

            <div>
              <span>PUBLISHED CONTENT</span>
              <h2>News Library</h2>
            </div>

            <button
              className="refresh-btn"
              onClick={loadNews}
            >
              ↻ Refresh
            </button>

          </div>

          <div className="content-list">

            {newsItems.length === 0 ? (

              <div className="empty-state">
                No news available.
              </div>

            ) : (

              newsItems.map((item) => (

                <article
                  key={item.id}
                  className="content-item"
                >

                  <div className="content-image">

                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title}
                      />
                    ) : (
                      <span>📰</span>
                    )}

                  </div>

                  <div className="content-info">

                    <span className="content-category">
                      {item.category}
                    </span>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.tamil_title}
                    </p>

                    <small>
                      {item.author_name || "PMK Media"}
                    </small>

                  </div>

                  <div className="content-actions">

                    <button
                      onClick={() =>
                        startEditNews(item)
                      }
                    >
                      ✏️
                    </button>

                    <button
                      onClick={() =>
                        deleteNews(item.id)
                      }
                    >
                      🗑️
                    </button>

                  </div>

                </article>

              ))

            )}

          </div>

        </section>

        {/* EVENTS */}

        <section className="admin-panel">

          <div className="panel-header">

            <div>
              <span>EVENT MANAGEMENT</span>
              <h2>Events</h2>
            </div>

            <div className="panel-buttons">

              <button
                className="refresh-btn"
                onClick={() => {
                  clearEventForm();
                  setShowEventForm(true);
                }}
              >
                + New Event
              </button>

              <button
                className="refresh-btn"
                onClick={loadEvents}
              >
                ↻
              </button>

            </div>

          </div>

          {showEventForm && (

            <form
              onSubmit={
                editingEventId !== null
                  ? updateEvent
                  : addEvent
              }
              className="modern-form"
            >

              <div className="form-grid">

                <div className="form-field">
                  <label>English Event Title *</label>

                  <input
                    value={eventTitle}
                    onChange={(e) =>
                      setEventTitle(e.target.value)
                    }
                    placeholder="Event title"
                  />
                </div>

                <div className="form-field">
                  <label>Tamil Event Title *</label>

                  <input
                    value={eventTamilTitle}
                    onChange={(e) =>
                      setEventTamilTitle(e.target.value)
                    }
                    placeholder="நிகழ்ச்சி தலைப்பு"
                  />
                </div>

              </div>

              <div className="form-grid">

                <div className="form-field">
                  <label>Description</label>

                  <textarea
                    value={eventDescription}
                    onChange={(e) =>
                      setEventDescription(e.target.value)
                    }
                    placeholder="Event description"
                  />
                </div>

                <div className="form-field">
                  <label>Tamil Description</label>

                  <textarea
                    value={eventTamilDescription}
                    onChange={(e) =>
                      setEventTamilDescription(e.target.value)
                    }
                    placeholder="நிகழ்ச்சி விளக்கம்"
                  />
                </div>

              </div>

              <div className="form-grid three">

                <div className="form-field">
                  <label>Date *</label>

                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) =>
                      setEventDate(e.target.value)
                    }
                  />
                </div>

                <div className="form-field">
                  <label>Time</label>

                  <input
                    value={eventTime}
                    onChange={(e) =>
                      setEventTime(e.target.value)
                    }
                    placeholder="10:00 AM"
                  />
                </div>

                <div className="form-field">
                  <label>Location *</label>

                  <input
                    value={eventLocation}
                    onChange={(e) =>
                      setEventLocation(e.target.value)
                    }
                    placeholder="Location"
                  />
                </div>

              </div>

              <div className="upload-box">

                <span>📅</span>

                <div>
                  <label>Event Image</label>

                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setEventImage(
                        e.target.files?.[0] || null
                      )
                    }
                  />

                  {eventImage && (
                    <small>
                      Selected: {eventImage.name}
                    </small>
                  )}

                  {eventImageUrl && !eventImage && (
                    <small>
                      Current image available
                    </small>
                  )}

                </div>

              </div>

              <div className="form-actions">

                <button
                  type="submit"
                  className="save-btn"
                  disabled={uploadingEventImage}
                >
                  {uploadingEventImage
                    ? "Uploading..."
                    : editingEventId !== null
                    ? "Update Event →"
                    : "Publish Event →"}
                </button>

                <button
                  type="button"
                  className="cancel-btn"
                  onClick={clearEventForm}
                >
                  Cancel
                </button>

              </div>

            </form>

          )}

          <div className="content-list">

            {events.length === 0 ? (

              <div className="empty-state">
                No events available.
              </div>

            ) : (

              events.map((item) => (

                <article
                  key={item.id}
                  className="content-item"
                >

                  <div className="content-image event-image">

                    {item.image_url ? (
                      <img
                        src={item.image_url}
                        alt={item.title}
                      />
                    ) : (
                      <span>📅</span>
                    )}

                  </div>

                  <div className="content-info">

                    <span className="content-category">
                      EVENT
                    </span>

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.tamil_title}
                    </p>

                    <small>
                      📅 {item.event_date}
                      {" • "}
                      {item.event_time || "Time not set"}
                      {" • "}
                      📍 {item.location}
                    </small>

                  </div>

                  <div className="content-actions">

                    <button
                      onClick={() =>
                        startEditEvent(item)
                      }
                    >
                      ✏️
                    </button>

                    <button
                      onClick={() =>
                        deleteEvent(item.id)
                      }
                    >
                      🗑️
                    </button>

                  </div>

                </article>

              ))

            )}

          </div>

        </section>

        {/* QUICK FEATURES */}

        <section className="quick-features">

          <div>
            <span>📰</span>
            <strong>News</strong>
            <small>Manage articles</small>
          </div>

          <div>
            <span>📅</span>
            <strong>Events</strong>
            <small>Manage events</small>
          </div>

          <div>
            <span>📸</span>
            <strong>Gallery</strong>
            <small>Coming soon</small>
          </div>

          <div>
            <span>📖</span>
            <strong>Magazine</strong>
            <small>Coming soon</small>
          </div>

        </section>

      </div>

      <footer className="admin-footer">
        PMK MEDIA • ADMIN CONTROL CENTER
      </footer>

    </main>
  );
}