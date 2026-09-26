"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { User } from "@supabase/supabase-js";

export default function ProfilePage() {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      setUser(user);
      setLoading(false);
    }

    loadUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (loading) {
    return (
      <main className="profile-page">
        <div className="profile-card">
          <h1>Loading...</h1>
        </div>
      </main>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <main className="profile-page">
      <div className="profile-card">

        <Link href="/" className="profile-back">
          ← Back to Home
        </Link>

        <div className="profile-avatar">
          👤
        </div>

        <h1>My Profile</h1>

        <p className="profile-label">
          Email
        </p>

        <p className="profile-email">
          {user.email}
        </p>

        <div className="profile-actions">

          <Link
            href="/notifications"
            className="profile-button"
          >
            🔔 Notifications
          </Link>

          <button
            onClick={handleLogout}
            className="profile-logout"
          >
            Logout
          </button>

        </div>

      </div>
    </main>
  );
}