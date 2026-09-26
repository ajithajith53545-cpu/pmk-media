"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function RegisterPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function register(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    setMessage(
      "Registration successful. Please check your email to confirm your account."
    );
  }

  return (
    <main className="register-page">
      {/* Background decoration */}
      <div className="register-bg">
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>
        <div className="pattern"></div>
      </div>

      {/* Header */}
      <header className="register-header">
        <Link href="/" className="register-logo">
          <span className="logo-mark">P</span>
          <span>
            <strong>PMK</strong>
            <small>POLITICS</small>
          </span>
        </Link>

        <Link href="/" className="back-home">
          ← Back to Home
        </Link>
      </header>

      {/* Main content */}
      <div className="register-container">
        {/* Left side */}
        <div className="register-intro">
          <div className="intro-label">PMK POLITICS</div>

          <h1>
            Be part of the
            <br />
            <span>conversation.</span>
          </h1>

          <p>
            Create your account to follow the latest news, events,
            publications and political updates.
          </p>

          <div className="intro-features">
            <div>
              <span>01</span>
              <p>Latest Political News</p>
            </div>

            <div>
              <span>02</span>
              <p>Events & Updates</p>
            </div>

            <div>
              <span>03</span>
              <p>Save Your Favourite Stories</p>
            </div>
          </div>
        </div>

        {/* Register card */}
        <div className="register-card">
          <div className="card-top">
            <span>JOIN PMK POLITICS</span>
            <div className="card-line"></div>
          </div>

          <h2>Create Account</h2>

          <p className="card-description">
            Create your account and stay connected.
          </p>

          {error && (
            <div className="register-error">
              {error}
            </div>
          )}

          {message && (
            <div className="register-success">
              {message}
            </div>
          )}

          <form onSubmit={register}>
            <div className="input-group">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>

              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="register-button"
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <span>→</span>}
            </button>
          </form>

          <div className="login-link">
            Already have an account?
            <a href="/login"> Login</a>
          </div>
        </div>
      </div>

      <footer className="register-footer">
        © {new Date().getFullYear()} PMK Politics. All rights reserved.
      </footer>

      <style jsx>{`
        .register-page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 15% 20%,
              rgba(255, 215, 0, 0.16),
              transparent 30%
            ),
            radial-gradient(
              circle at 85% 80%,
              rgba(255, 170, 0, 0.12),
              transparent 30%
            ),
            #090909;
          color: #fff;
          display: flex;
          flex-direction: column;
          font-family: Arial, Helvetica, sans-serif;
        }

        .register-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .pattern {
          position: absolute;
          inset: 0;
          opacity: 0.08;
          background-image:
            linear-gradient(
              rgba(255, 255, 255, 0.08) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.08) 1px,
              transparent 1px
            );
          background-size: 60px 60px;
        }

        .glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
        }

        .glow-one {
          width: 420px;
          height: 420px;
          background: rgba(255, 190, 0, 0.13);
          top: -180px;
          left: -120px;
        }

        .glow-two {
          width: 500px;
          height: 500px;
          background: rgba(255, 120, 0, 0.1);
          right: -220px;
          bottom: -220px;
        }

        .register-header {
          position: relative;
          z-index: 2;
          width: 100%;
          padding: 28px 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-sizing: border-box;
        }

        .register-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          color: white;
          text-decoration: none;
        }

        .logo-mark {
          width: 44px;
          height: 44px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #ffd000, #ff8c00);
          color: #111;
          font-size: 22px;
          font-weight: 900;
        }

        .register-logo strong {
          display: block;
          font-size: 20px;
          letter-spacing: 2px;
        }

        .register-logo small {
          display: block;
          font-size: 9px;
          letter-spacing: 3px;
          color: #aaa;
          margin-top: 2px;
        }

        .back-home {
          color: #aaa;
          text-decoration: none;
          font-size: 14px;
          transition: 0.2s;
        }

        .back-home:hover {
          color: #fff;
        }

        .register-container {
          position: relative;
          z-index: 2;
          flex: 1;
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 460px;
          gap: 100px;
          align-items: center;
          padding: 40px 0 80px;
          box-sizing: border-box;
        }

        .register-intro {
          max-width: 600px;
        }

        .intro-label {
          display: inline-block;
          color: #ffd000;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 4px;
          margin-bottom: 22px;
        }

        .register-intro h1 {
          margin: 0;
          font-size: clamp(48px, 6vw, 82px);
          line-height: 0.98;
          letter-spacing: -4px;
          font-weight: 800;
        }

        .register-intro h1 span {
          background: linear-gradient(90deg, #ffd000, #ff9500);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .register-intro > p {
          max-width: 500px;
          margin: 30px 0 40px;
          color: #aaa;
          font-size: 17px;
          line-height: 1.7;
        }

        .intro-features {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .intro-features div {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .intro-features span {
          color: #ffd000;
          font-size: 12px;
          font-weight: 700;
        }

        .intro-features p {
          margin: 0;
          color: #ddd;
          font-size: 14px;
        }

        .register-card {
          background: rgba(255, 255, 255, 0.97);
          color: #111;
          border-radius: 24px;
          padding: 42px;
          box-shadow:
            0 30px 100px rgba(0, 0, 0, 0.45),
            0 0 0 1px rgba(255, 255, 255, 0.1);
        }

        .card-top {
          display: flex;
          align-items: center;
          gap: 15px;
          color: #999;
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 700;
        }

        .card-line {
          flex: 1;
          height: 1px;
          background: #ddd;
        }

        .register-card h2 {
          margin: 22px 0 8px;
          font-size: 32px;
          letter-spacing: -1px;
        }

        .card-description {
          margin: 0 0 30px;
          color: #777;
          font-size: 14px;
        }

        .input-group {
          margin-bottom: 20px;
        }

        .input-group label {
          display: block;
          margin-bottom: 8px;
          font-size: 12px;
          font-weight: 700;
          color: #333;
        }

        .input-group input {
          width: 100%;
          box-sizing: border-box;
          padding: 15px 16px;
          border: 1px solid #ddd;
          border-radius: 10px;
          background: #fafafa;
          color: #111;
          font-size: 14px;
          outline: none;
          transition: 0.2s;
        }

        .input-group input:focus {
          border-color: #e0a900;
          background: #fff;
          box-shadow: 0 0 0 3px rgba(255, 200, 0, 0.12);
        }

        .register-button {
          width: 100%;
          margin-top: 5px;
          padding: 16px;
          border: 0;
          border-radius: 10px;
          background: #111;
          color: #fff;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          transition: 0.25s;
        }

        .register-button:hover {
          background: #252525;
          transform: translateY(-1px);
        }

        .register-button span {
          font-size: 18px;
        }

        .register-button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .register-error,
        .register-success {
          padding: 12px 14px;
          border-radius: 9px;
          margin-bottom: 20px;
          font-size: 13px;
          line-height: 1.5;
        }

        .register-error {
          background: #fff0f0;
          color: #b00020;
          border: 1px solid #ffd4d4;
        }

        .register-success {
          background: #effaf0;
          color: #26732c;
          border: 1px solid #cceccc;
        }

        .login-link {
          text-align: center;
          margin-top: 24px;
          color: #777;
          font-size: 13px;
        }

        .login-link a {
          color: #111;
          font-weight: 700;
          text-decoration: none;
        }

        .register-footer {
          position: relative;
          z-index: 2;
          text-align: center;
          padding: 20px;
          color: #666;
          font-size: 11px;
        }

        @media (max-width: 900px) {
          .register-container {
            grid-template-columns: 1fr;
            gap: 40px;
            max-width: 650px;
          }

          .register-intro {
            text-align: center;
            margin: 0 auto;
          }

          .register-intro > p {
            margin-left: auto;
            margin-right: auto;
          }

          .intro-features {
            align-items: center;
          }

          .register-card {
            width: 100%;
            box-sizing: border-box;
          }
        }

        @media (max-width: 600px) {
          .register-header {
            padding: 20px;
          }

          .back-home {
            font-size: 12px;
          }

          .register-container {
            width: 92%;
            padding-top: 25px;
          }

          .register-intro h1 {
            font-size: 48px;
            letter-spacing: -2px;
          }

          .register-intro > p {
            font-size: 14px;
          }

          .register-card {
            padding: 28px 22px;
            border-radius: 18px;
          }

          .register-card h2 {
            font-size: 27px;
          }

          .intro-features {
            display: none;
          }
        }
      `}
      </style>
    </main>
  );
}