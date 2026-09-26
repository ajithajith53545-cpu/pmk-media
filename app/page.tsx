"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";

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

interface GalleryItem {
  id: number | string;
  image_url: string;
  title?: string;
  category?: string;
  description?: string;
  status?: string;
  created_at?: string;
}

interface MagazineItem {
  id: number | string;
  title?: string;
  description?: string;
  pdf_url: string;
  cover_image_url?: string;
  issue?: string;
  status?: string;
  created_at?: string;
}

interface VideoItem {
  id: number | string;
  video_url: string;
  thumbnail_url?: string;
  title?: string;
  category?: string;
  description?: string;
  status?: string;
  created_at?: string;
}



const categories = [
  "All",
  "Political News",
  "District News",
  "Official Statement",
  "Youth & Students",
  "Development",
  "Press Release",
];

export default function Home() {
  const router = useRouter();
  const [language, setLanguage] = useState<"en" | "ta">("ta");

  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);

  const [events, setEvents] = useState<EventItem[]>([]);

  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);

  const [videoItems, setVideoItems] = useState<VideoItem[]>([]);

  const [magazineItems, setMagazineItems] = useState<MagazineItem[]>([]);

  const [search, setSearch] = useState("");
  const [user, setUser] = useState<User | null>(null);

  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);

  const [newsletterEmail, setNewsletterEmail] = useState("");

  const [issue, setIssue] = useState("");

  const [message, setMessage] = useState("");



  useEffect(() => {
    async function loadNews() {
      try {
        const { data, error } = await supabase
          .from("news")
          .select("*")
          .eq("status", "published")
          .order("created_at", { ascending: false });

        if (error) {
          console.error("Supabase news error:", error);
          setNewsItems([]);
        } else {
          setNewsItems(data || []);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadNews();
  }, []);

  useEffect(() => {
  async function loadGallery() {
    try {
      const { data, error } = await supabase
        .from("gallery")
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Supabase gallery error:", error);
        setGalleryItems([]);
      } else {
        setGalleryItems(data || []);
      }
    } catch (error) {
      console.error("Gallery error:", error);
      setGalleryItems([]);
    }
  }

  loadGallery();
}, []);

  useEffect(() => {
  async function loadVideos() {
    try {
      const { data, error } = await supabase
        .from("videos")
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Videos error:", error);
        setVideoItems([]);
        return;
      }

      setVideoItems(data || []);
    } catch (error) {
      console.error("Videos error:", error);
      setVideoItems([]);
    }
  }

  loadVideos();
}, []);

useEffect(() => {
  async function loadMagazines() {
    try {
      const { data, error } = await supabase
        .from("magazines")
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Magazines error:", error);
        setMagazineItems([]);
        return;
      }

      setMagazineItems(data || []);
    } catch (error) {
      console.error("Magazines error:", error);
      setMagazineItems([]);
    }
  }

  loadMagazines();
}, []);

  useEffect(() => {
  async function loadEvents() {
    try {
      const { data, error } = await supabase
        .from("events")
        .select("*")
        .eq("status", "published")
        .order("event_date", { ascending: true });

      if (error) {
        console.error("Supabase events error:", error);
        setEvents([]);
      } else {
        setEvents(data || []);
      }
    } catch (error) {
      console.error("Events error:", error);
      setEvents([]);
    }
  }

  loadEvents();
}, []);

const filteredNews = newsItems.filter((item) => {
  const query = search.toLowerCase().trim();

  const matchesSearch =
    query === "" ||
    item.title?.toLowerCase().includes(query) ||
    item.tamil_title?.toLowerCase().includes(query) ||
    item.description?.toLowerCase().includes(query) ||
    item.tamil_description?.toLowerCase().includes(query) ||
    item.category?.toLowerCase().includes(query);

  const matchesCategory =
    category === "All" || item.category === category;

  return matchesSearch && matchesCategory;
});

  async function subscribeNewsletter(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!newsletterEmail.trim()) {
      setMessage("Please enter your email.");
      return;
    }

    try {
      const { error } = await supabase
        .from("newsletter_subscribers")
        .insert({
          email: newsletterEmail.trim(),
        });

      if (error) {
        console.error(error);
        setMessage("Subscription could not be completed.");
        return;
      }

      setMessage("Newsletter subscription successful.");
      setNewsletterEmail("");
    } catch {
      setMessage("Something went wrong.");
    }
  }
  useEffect(() => {
  async function loadUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    setUser(user);
  }

  loadUser();

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    setUser(session?.user ?? null);
  });

  return () => {
    subscription.unsubscribe();
  };
}, []);
async function handleLogout() {
  await supabase.auth.signOut();

  setUser(null);

  router.push("/");
}

  async function submitIssue(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!issue.trim()) {
      setMessage("Please write your issue.");
      return;
    }

    try {
      const { error } = await supabase
        .from("public_issues")
        .insert({
          issue_text: issue.trim(),
          status: "pending",
        });

      if (error) {
        console.error(error);
        setMessage("Issue submission failed.");
        return;
      }

      setMessage("Your public issue has been submitted for review.");
      setIssue("");
    } catch {
      setMessage("Something went wrong.");
    }
  }

  return (
    <main className="site">

      {/* ================= HEADER ================= */}

      <header className="main-header">

        <div className="header-inner">

          <a href="#" className="brand">

            
          <div className="mango-logo">
   <Image
  src="/pmk-logo.png"
  alt="PMK Logo"
  width={60}
  height={60}
  style={{
    width: "60px",
    height: "auto",
  }}
/>
</div>

            <div>
              <div className="brand-title">
                PMK
              </div>

              <div className="brand-politics">
                POLITICS
              </div>

              <div className="brand-tamil">
                மக்கள் • செய்தி • மாற்றம்
              </div>
            </div>

          </a>

          <nav className="desktop-nav">

            <a href="#home" className="active">
              Home
            </a>

            <Link href="/news">
              News
            </Link>

            <a href="#events">
              Events
            </a>

            <a href="#gallery">
              Gallery
            </a>

            <a href="#magazine">
              Magazine
            </a>

            <a href="#about">
              About
            </a>

            <a href="#contact">
              Contact
            </a>

          </nav>

          <div className="header-actions">

            <div className="search-box">
  <span>🔍</span>

  <input
    type="text"
    placeholder={language === "ta" ? "செய்தி தேடுங்கள்..." : "Search news..."}
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>
            <button
              className="language-button"
              onClick={() =>
                setLanguage(language === "en" ? "ta" : "en")
              }
            >
              {language === "en" ? "தமிழ்" : "English"}
            </button>
<Link
  href="/notifications"
  className="notification-header-button"
  title="Notifications"
>
  🔔
</Link>
            {user ? (
  <div className="auth-area">
    <Link
  href="/profile"
  className="user-email"
>
  👤 {user.email}
</Link>

    <button
      className="logout-button"
      onClick={handleLogout}
    >
      Logout
    </button>
  </div>
) : (
  <div className="auth-area">
    <Link
      href="/login"
      className="header-login-button"
    >
      Login
    </Link>

    <Link
      href="/register"
      className="header-register-button"
    >
      Register
    </Link>
  </div>
)}

          </div>

        </div>

      </header>

      {/* ================= HERO ================= */}

<section id="home" className="hero">

  <div className="hero-background"></div>

  <div className="hero-overlay"></div>

  <div className="hero-content">

    <div className="hero-text">

      <div className="hero-small">
        PMK POLITICS
      </div>

      <h1>
        {language === "ta"
          ? "உண்மையான மாற்றத்திற்கான மக்கள் குரல்"
          : "A People's Voice for Real Change"}
      </h1>

      <div className="hero-highlight">
        {language === "ta"
          ? "இளைஞர்களின் குரல் • மக்களின் நம்பிக்கை"
          : "Voice of Youth • Trust of People"}
      </div>

      <p>
        {language === "ta"
          ? "செய்திகள் • மக்கள் பிரச்சினைகள் • நிகழ்வுகள் • அதிகாரப்பூர்வ தகவல்கள்"
          : "News • Public Issues • Events • Official Updates"}
      </p>

      <div className="hero-buttons">

        <a href="#news" className="yellow-button">
          Latest News →
        </a>

        <a href="#events" className="outline-button">
          View Events
        </a>

      </div>

    </div>

  </div>

  <div className="hero-dots">
    <span></span>
    <span className="active-dot"></span>
    <span></span>
  </div>

</section>
      {/* ================= QUICK LINKS ================= */}

      <section className="quick-links">

        <QuickLink
          icon="📢"
          title="Latest News"
          subtitle="View all news"
          color="red"
          href="#news"
        />

        <QuickLink
          icon="👥"
          title="District Issues"
          subtitle="View issues"
          color="yellow"
          href="#issues"
        />

        <QuickLink
          icon="📅"
          title="Events"
          subtitle="Upcoming events"
          color="blue"
          href="#events"
        />

        <QuickLink
          icon="📸"
          title="Photo Gallery"
          subtitle="View gallery"
          color="purple"
          href="#gallery"
        />

        <QuickLink
          icon="▶"
          title="Video Gallery"
          subtitle="Watch videos"
          color="green"
          href="#gallery"
        />

        <QuickLink
          icon="📖"
          title="Digital Magazine"
          subtitle="Read magazine"
          color="cyan"
          href="#magazine"
        />

      </section>

      {/* ================= MAIN CONTENT ================= */}

      <section className="content-wrapper">

        {/* LEFT SIDEBAR */}

        <aside className="left-sidebar">

          <div className="panel">

            <h3>
              Categories
            </h3>

            <div className="category-list">

              {categories.map((item) => (

                <button
                  key={item}
                  className={
                    category === item
                      ? "category-item selected"
                      : "category-item"
                  }
                  onClick={() => setCategory(item)}
                >

                  <span>
                    {getCategoryIcon(item)}
                  </span>

                  <span>
                    {item}
                  </span>

                  <strong>
                    {item === "All"
                      ? newsItems.length
                      : newsItems.filter(
                          (news) =>
                            news.category === item
                        ).length}
                  </strong>

                </button>

              ))}

            </div>

          </div>

          {/* Quote card */}

          <div className="quote-card">

            <div className="quote-text">
              “மக்களிடமிருந்து
              மக்களுக்காக
              மக்கள் குரல்”
            </div>

            <div className="quote-author">
              — PMK Politics
            </div>

          </div>

        </aside>

        {/* CENTER */}

        <section className="news-section" id="news">

          <div className="section-heading">

            <div>

              <span className="fire">
                🔥
              </span>

              <h2>
                Latest News
              </h2>

            </div>

            <div className="news-tabs">

              <button
                className={
                  category === "All"
                    ? "selected"
                    : ""
                }
                onClick={() => setCategory("All")}
              >
                All
              </button>

              <button
                onClick={() =>
                  setCategory("Political News")
                }
              >
                Political
              </button>

              <button
                onClick={() =>
                  setCategory("District News")
                }
              >
                District
              </button>

              <button
                onClick={() =>
                  setCategory("Official Statement")
                }
              >
                Official
              </button>

            </div>

          </div>

          {loading ? (

            <div className="loading">
              Loading latest news...
            </div>

          ) : filteredNews.length === 0 ? (

            <div className="empty-news">

              <div>
                📰
              </div>

              <h3>
                No published news yet
              </h3>

              <p>
                Add published news from the admin dashboard.
              </p>

            </div>

          ) : (

            <div className="news-grid">

              {filteredNews.map((item) => (
  <article
    key={item.id}
    className="news-card"
  >

    <div className="news-image">
      {item.image_url ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.image_url}
            alt={item.title}
          />
        </>
      ) : (
        <div className="image-placeholder">
          📰
        </div>
      )}

      <span className="news-category">
        {item.category}
      </span>
    </div>

    <div className="news-card-body">

      <h3>
        {language === "ta"
          ? item.tamil_title || item.title
          : item.title}
      </h3>

      <p>
        {language === "ta"
          ? item.tamil_description || item.description
          : item.description}
      </p>

      <div className="news-footer">

        <span>
          {item.created_at
            ? new Date(
                item.created_at
              ).toLocaleDateString("en-IN")
            : ""}
        </span>

        <Link
          href={`/news/${item.id}`}
          className="read-more-button"
        >
          Read More →
        </Link>

      </div>

    </div>

  </article>
))}


            </div>

          )}

          {/* Bottom feature cards */}

          <div className="feature-row">

            <FeatureCard
              icon="📸"
              title="Photo Gallery"
              text="Photos from public meetings and programmes."
              color="purple"
            />

            <FeatureCard
              icon="▶"
              title="Video Gallery"
              text="Watch interviews and public events."
              color="green"
            />

            <FeatureCard
              icon="📖"
              title="Digital Magazine"
              text="Read our latest magazine in PDF."
              color="blue"
            />

          </div>

        </section>

        {/* RIGHT SIDEBAR */}

        <aside className="right-sidebar">

          {/* Events */}

          <div className="panel">

            <div className="panel-heading">

              <h3>
                📅 Upcoming Events
              </h3>

              <a href="#events">
                View All →
              </a>

            </div>

            <div className="events-list">

  {events.length === 0 ? (

    <div className="no-events">
      <span>📅</span>
      <p>No upcoming events</p>
    </div>

  ) : (

    events.map((event) => (

      <div
        className="event-item"
        key={event.id}
      >

        {/* DATE */}
        <div className="event-date">

          <span className="event-day">
            {new Date(event.event_date).toLocaleDateString(
              "en-IN",
              { day: "2-digit" }
            )}
          </span>

          <span className="event-month">
            {new Date(event.event_date).toLocaleDateString(
              "en-IN",
              { month: "short" }
            ).toUpperCase()}
          </span>

        </div>


        {/* EVENT CONTENT */}
        <div className="event-content">

          <h4>
            {language === "ta"
              ? event.tamil_title || event.title
              : event.title}
          </h4>


          <div className="event-meta">

            {event.event_time && (
              <span>
                🕐 {event.event_time}
              </span>
            )}

            {event.location && (
              <span>
                📍 {event.location}
              </span>
            )}

          </div>

        </div>

      </div>

    ))

  )}

</div>

          </div>

          {/* Newsletter */}

          <div className="panel newsletter-panel">

            <h3>
              📩 Newsletter
            </h3>

            <p>
              Get latest updates in your inbox.
            </p>

            <form
              onSubmit={subscribeNewsletter}
            >

              <input
                type="email"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) =>
                  setNewsletterEmail(
                    e.target.value
                  )
                }
              />

              <button>
                Subscribe
              </button>

            </form>

          </div>

          {/* Public issue */}

          <div
            className="panel issue-panel"
            id="issues"
          >

            <h3>
              💬 Report a Public Issue
            </h3>

            <p>
              Your voice matters. Submit your issue.
            </p>

            <form
              onSubmit={submitIssue}
            >

              <textarea
                placeholder="Write your issue here..."
                value={issue}
                onChange={(e) =>
                  setIssue(e.target.value)
                }
              />

              <button>
                Submit Issue
              </button>

            </form>

          </div>

          {/* Social */}

          <div className="panel social-panel">

            <h3>
              Social Media
            </h3>

            <div className="social-icons">

              <a href="#">▶</a>
              <a href="#">f</a>
              <a href="#">𝕏</a>
              <a href="#">◎</a>
              <a href="#">◉</a>

            </div>

            <p>
              Follow for latest updates
            </p>

          </div>

        </aside>

      </section>

      {/* ================= EVENTS ================= */}

<section
  className="full-section"
  id="events"
>
  <div className="section-title-center">
    <span>EVENTS</span>

    <h2>
      Upcoming Programmes
    </h2>
  </div>

  <div className="large-events">

    {events.length === 0 ? (
      <div className="no-large-events">
        <div>📅</div>

        <h3>
          No upcoming programmes
        </h3>

        <p>
          New events will appear here.
        </p>
      </div>
    ) : (
      events.map((event) => (
        <article
          className="large-event-card"
          key={event.id}
        >

          {/* EVENT IMAGE */}

          <div className="large-event-image">

            {event.image_url ? (
              <Image
                src={event.image_url}
                alt={event.title}
                width={800}
                height={450}
              />
            ) : (
              <div className="event-image-placeholder">
                📅
              </div>
            )}

            <div className="large-event-date">

              <span>
                {new Date(
                  event.event_date
                ).toLocaleDateString(
                  "en-IN",
                  {
                    day: "2-digit",
                  }
                )}
              </span>

              <small>
                {new Date(
                  event.event_date
                )
                  .toLocaleDateString(
                    "en-IN",
                    {
                      month: "short",
                    }
                  )
                  .toUpperCase()}
              </small>

            </div>

          </div>

          {/* EVENT CONTENT */}

          <div className="large-event-content">

            <span className="event-label">
              UPCOMING EVENT
            </span>

            <h3>
              {language === "ta"
                ? event.tamil_title ||
                  event.title
                : event.title}
            </h3>

            {event.description && (
              <p className="large-event-description">
                {language === "ta"
                  ? event.tamil_description ||
                    event.description
                  : event.description}
              </p>
            )}

            <div className="large-event-info">

              {event.event_time && (
                <span>
                  🕐 {event.event_time}
                </span>
              )}

              <span>
                📍 {event.location ||
                  "Tamil Nadu"}
              </span>

            </div>

            <Link
  href={`/event/${event.id}`}
  className="event-view-button"
>
  View Event →
</Link>

          </div>

        </article>
      ))
    )}

  </div>
</section>

{/* ================= GALLERY ================= */}

<section
  className="full-section gallery-section"
  id="gallery"
>

  <div className="section-title-center">

    <span>
      MEDIA
    </span>

    <h2>
      Photo & Video Gallery
    </h2>

  </div>

  <div className="gallery-grid">

    {galleryItems.length === 0 ? (
      <div className="empty-gallery">

        <div>
          📸
        </div>

        <h3>
          No gallery images yet
        </h3>

        <p>
          Gallery images will appear here.
        </p>

      </div>
    ) : (

      galleryItems.map((item) => (

        <div
          className="gallery-card"
          key={item.id}
        >

          <div className="gallery-image">

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image_url}
              alt={item.title || "Gallery image"}
            />

          </div>

          <div className="gallery-content">

            <span>
              {item.category}
            </span>

            <h3>
              {item.title || "Gallery"}
            </h3>

            {item.description && (
              <p>
                {item.description}
              </p>
            )}

          </div>

        </div>

      ))

    )}

  </div>

</section>

{/* ================= DIGITAL MAGAZINE ================= */}

<section
  className="full-section magazine-section"
  id="magazine"
>

  <div className="section-title-center">

    <span>
      PUBLICATIONS
    </span>

    <h2>
      Digital Magazine
    </h2>

    <p>
      Read our latest digital publications
    </p>

  </div>

  <div className="magazine-grid">

    {magazineItems.length === 0 ? (

      <div className="empty-magazine">

        <div>
          📖
        </div>

        <h3>
          No magazines yet
        </h3>

        <p>
          Digital magazines will appear here.
        </p>

      </div>

    ) : (

      magazineItems.map((magazine) => (

        <article
          className="magazine-card"
          key={magazine.id}
        >

          <div className="magazine-cover">

            {magazine.cover_image_url ? (

              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={magazine.cover_image_url}
                alt={magazine.title || "Magazine cover"}
              />

            ) : (

              <div className="magazine-placeholder">
                📖
              </div>

            )}

          </div>

          <div className="magazine-content">

            <span className="magazine-issue">
              {magazine.issue || "Latest Issue"}
            </span>

            <h3>
              {magazine.title || "Digital Magazine"}
            </h3>

            {magazine.description && (
              <p>
                {magazine.description}
              </p>
            )}

          <div className="magazine-actions">

  <a
    href={magazine.pdf_url}
    target="_blank"
    rel="noopener noreferrer"
    className="magazine-read-button"
  >
    📖 Read Magazine
  </a>

  <a
    href={magazine.pdf_url}
    target="_blank"
    rel="noopener noreferrer"
    className="magazine-download-button"
  >
    ⬇ Download PDF
  </a>

</div>

          </div>

        </article>

      ))

    )}

  </div>

</section>


{/* ================= VIDEOS / REELS ================= */}

<section
  className="full-section video-section"
  id="videos"
>

  <div className="section-title-center">

    <span>
      MEDIA
    </span>

    <h2>
      Videos & Reels
    </h2>

    <p>
      Latest videos and programme highlights
    </p>

  </div>

  <div className="video-grid">

    {videoItems.length === 0 ? (

      <div className="empty-video">

        <div>
          🎬
        </div>

        <h3>
          No videos yet
        </h3>

        <p>
          Videos will appear here.
        </p>

      </div>

    ) : (

      videoItems.map((item) => (

        <div
          className="video-card"
          key={item.id}
        >

          <div className="video-player">

            <video
              controls
              preload="metadata"
              poster={item.thumbnail_url || undefined}
            >

              <source
                src={item.video_url}
                type="video/mp4"
              />

              Your browser does not support video playback.

            </video>

          </div>

          <div className="video-content">

            <span>
              {item.category || "Video"}
            </span>

            <h3>
              {item.title || "Video"}
            </h3>

            {item.description && (
              <p>
                {item.description}
              </p>
            )}

          </div>

        </div>

      ))

    )}

  </div>

</section>


      {/* ================= ABOUT ================= */}

      <section
        className="about-section"
        id="about"
      >

        <div className="about-inner">

          <div>

            <span>
              ABOUT PMK POLITICS
            </span>

            <h2>
              Modern Digital Political Media
            </h2>

          </div>

          <p>
            PMK Politics is designed as a digital media
            platform for publishing news, official
            statements, public issues, events, photos,
            videos and digital publications.
          </p>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer
        className="footer"
        id="contact"
      >

        <div className="footer-grid">

          <div className="footer-brand">

        <div className="footer-logo">
  <Image
    src="/pmk-logo.png"
    alt="PMK Logo"
    width={120}
    height={120}
    style={{
      width: "45px",
      height: "auto",
    }}
  />
</div>

            <h2>
              PMK POLITICS
            </h2>

            <p>
              மக்கள் • செய்தி • மாற்றம்
            </p>

          </div>

          <div>

            <h3>
              Quick Links
            </h3>

            <a href="#home">
              Home
            </a>

            <a href="#news">
              News
            </a>

            <a href="#events">
              Events
            </a>

            <a href="#gallery">
              Gallery
            </a>

          </div>

          <div>

            <h3>
              Media
            </h3>

            <a href="#magazine">
              Digital Magazine
            </a>

            <a href="#gallery">
              Photo Gallery
            </a>

            <a href="#gallery">
              Video Gallery
            </a>

          </div>

          <div>

            <h3>
              Contact
            </h3>

            <p>
              📞 +91 XXXXX XXXXX
            </p>

            <p>
              ✉️ info@pmkpolitics.in
            </p>

            <p>
              📍 Tamil Nadu, India
            </p>

          </div>

        </div>

        <div className="footer-bottom">

          <span>
            © 2026 PMK Politics. All rights reserved.
          </span>

          <span>
            Privacy Policy • Terms
          </span>

        </div>

      </footer>

      {message && (

        <div className="toast">
          {message}
        </div>

      )}

    </main>
  );
}

/* ================= QUICK LINK ================= */

function QuickLink({
  icon,
  title,
  subtitle,
  color,
  href,
}: {
  icon: string;
  title: string;
  subtitle: string;
  color: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className={`quick-link ${color}`}
    >

      <div className="quick-icon">
        {icon}
      </div>

      <div>

        <strong>
          {title}
        </strong>

        <span>
          {subtitle} →
        </span>

      </div>

    </a>
  );
}

/* ================= FEATURE CARD ================= */

function FeatureCard({
  icon,
  title,
  text,
  color,
}: {
  icon: string;
  title: string;
  text: string;
  color: string;
}) {
  return (
    <div className={`feature-card ${color}`}>

      <div className="feature-icon">
        {icon}
      </div>

      <div>

        <h3>
          {title}
        </h3>

        <p>
          {text}
        </p>

        <button>
          Explore →
        </button>

      </div>

    </div>
  );
}

/* ================= CATEGORY ICON ================= */

function getCategoryIcon(category: string) {
  switch (category) {
    case "Political News":
      return "🏛️";

    case "District News":
      return "📍";

    case "Official Statement":
      return "📄";

    case "Youth & Students":
      return "🎓";

    case "Development":
      return "🏗️";

    case "Press Release":
      return "📰";

    default:
      return "📰";
  }
}

