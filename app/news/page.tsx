"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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

const categories = [
  "All",
  "Political News",
  "District News",
  "Official Statement",
  "Youth & Students",
  "Development",
  "Press Release",
];

export default function NewsPage() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNews() {
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .eq("status", "published")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("News error:", error);
        setNewsItems([]);
      } else {
        setNewsItems(data || []);
      }

      setLoading(false);
    }

    loadNews();
  }, []);

  const filteredNews = newsItems.filter((item) => {
    const text = `
      ${item.title || ""}
      ${item.tamil_title || ""}
      ${item.description || ""}
      ${item.tamil_description || ""}
      ${item.category || ""}
    `.toLowerCase();

    const matchesSearch = text.includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="news-page">

      <div className="news-page-container">

        <Link href="/" className="back-button">
          ← Back to Home
        </Link>

        <div className="news-page-header">
          <span>PMK POLITICS</span>
          <h1>Latest News</h1>
          <p>
            Latest published news, updates and public information.
          </p>
        </div>

        <div className="news-page-controls">

          <input
            type="text"
            placeholder="Search news..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="news-category-buttons">

            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}

          </div>

        </div>

        {loading ? (
          <div className="loading">
            Loading news...
          </div>
        ) : filteredNews.length === 0 ? (
          <div className="empty-news">
            <div>📰</div>
            <h3>No news found</h3>
            <p>
              Try another search or category.
            </p>
          </div>
        ) : (
          <div className="all-news-grid">

            {filteredNews.map((item) => (

              <article
                key={item.id}
                className="all-news-card"
              >

                <div className="all-news-image">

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

                  <span>
                    {item.category}
                  </span>

                </div>

                <div className="all-news-body">

                  <h2>
                    {item.tamil_title || item.title}
                  </h2>

                  <p>
                    {item.tamil_description ||
                      item.description}
                  </p>

                  <div className="all-news-footer">

                    <small>
                      {item.created_at
                        ? new Date(
                            item.created_at
                          ).toLocaleDateString("en-IN")
                        : ""}
                    </small>

                    <Link
                      href={`/news/${item.id}`}
                    >
                      Read More →
                    </Link>

                  </div>

                </div>

              </article>

            ))}

          </div>
        )}

      </div>

    </main>
  );
}