"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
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

export default function NewsDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const [news, setNews] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNews() {
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .eq("id", id)
        .eq("status", "published")
        .single();

      if (error) {
        console.error("News detail error:", error);
        setNews(null);
      } else {
        setNews(data);
      }

      setLoading(false);
    }

    if (id) {
      loadNews();
    }
  }, [id]);

  if (loading) {
    return (
      <main className="news-detail-page">
        <div className="news-detail-container">
          <h1>Loading news...</h1>
        </div>
      </main>
    );
  }

  if (!news) {
    return (
      <main className="news-detail-page">
        <div className="news-detail-container">
          <h1>News not found</h1>

          <Link href="/" className="back-button">
            ← Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const formattedDate = news.created_at
    ? new Date(news.created_at).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <main className="news-detail-page">
      <div className="news-detail-container">

        <Link href="/" className="back-button">
          ← Back to Home
        </Link>

        <article className="news-detail-card">

          {news.image_url && (
            <div className="news-detail-image">
              <Image
                src={news.image_url}
                alt={news.title}
                fill
                unoptimized
                style={{ objectFit: "cover" }}
              />
            </div>
          )}

          <div className="news-detail-content">

            <span className="news-detail-category">
              {news.category}
            </span>

            <h1>{news.title}</h1>

            {news.tamil_title && (
              <h2>{news.tamil_title}</h2>
            )}

            <div className="news-detail-meta">
              {news.author_name && (
                <span>By {news.author_name}</span>
              )}

              {formattedDate && (
                <span>• {formattedDate}</span>
              )}
            </div>

            {news.description && (
              <p className="news-detail-description">
                {news.description}
              </p>
            )}

            {news.tamil_description && (
              <p className="news-detail-tamil">
                {news.tamil_description}
              </p>
            )}

          </div>

        </article>

      </div>
    </main>
  );
}