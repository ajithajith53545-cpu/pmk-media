"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loginWithGoogle() {
    setError("");

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setError(error.message);
    }
  }

  async function loginWithEmail(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.push("/");
  }

  return (
    <main className="login-page">

      {/* TOP HEADER */}
      <header className="login-header">
        <Link href="/" className="login-logo">
          <span className="logo-mark">P</span>

          <span>
            <strong>PMK</strong>
            <small>POLITICS</small>
          </span>
        </Link>

        <Link href="/" className="home-link">
          ← Back to Home
        </Link>
      </header>

      {/* MAIN */}
      <div className="login-container">

        {/* LEFT CONTENT */}
        <div className="login-intro">

          <div className="intro-label">
            PMK POLITICS
          </div>

          <h1>
            Welcome
            <br />
            <span>back.</span>
          </h1>

          <p>
            Login to stay connected with the latest
            political news, events, videos and
            publications.
          </p>

          <div className="intro-points">
            <div>
              <span>01</span>
              Latest News
            </div>

            <div>
              <span>02</span>
              Political Events
            </div>

            <div>
              <span>03</span>
              Digital Magazine
            </div>
          </div>

        </div>

        {/* LOGIN CARD */}
        <div className="login-card">

          <div className="card-label">
            MEMBER LOGIN
          </div>

          <h2>Login</h2>

          <p className="card-description">
            Sign in to your PMK Politics account.
          </p>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          {/* GOOGLE */}
          <button
            type="button"
            onClick={loginWithGoogle}
            className="google-button"
          >
            <span className="google-icon">G</span>
            Continue with Google
          </button>

          <div className="divider">
            <span>OR</span>
          </div>

          {/* EMAIL LOGIN */}
          <form onSubmit={loginWithEmail}>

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
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="login-button"
            >
              {loading ? "Logging in..." : "Login"}
              {!loading && <span>→</span>}
            </button>

          </form>

          <div className="register-link">
            Don&apos;t have an account?
            <a href="/register"> Create Account</a>
          </div>

        </div>

      </div>

      <footer className="login-footer">
        © {new Date().getFullYear()} PMK Politics. All rights reserved.
      </footer>


      {/* FULL PAGE CSS */}
      <style jsx>{`

        .login-page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow: hidden;

          background:
            linear-gradient(
              to bottom,
              #0057b8 0%,
              #0057b8 33%,
              #ffd400 33%,
              #ffd400 66%,
              #d71920 66%,
              #d71920 100%
            );

          color: #111;

          display: flex;
          flex-direction: column;

          font-family:
            Arial,
            Helvetica,
            sans-serif;
        }


        /* HEADER */

        .login-header {
          position: relative;
          z-index: 2;

          width: 100%;
          box-sizing: border-box;

          padding: 25px 5%;

          display: flex;
          align-items: center;
          justify-content: space-between;
        }


        .login-logo {
          display: flex;
          align-items: center;
          gap: 12px;

          text-decoration: none;
          color: white;
        }


        .logo-mark {
          width: 46px;
          height: 46px;

          border-radius: 12px;

          display: flex;
          align-items: center;
          justify-content: center;

          background: #ffd400;

          color: #111;

          font-size: 22px;
          font-weight: 900;

          box-shadow:
            0 5px 20px rgba(0,0,0,.2);
        }


        .login-logo strong {
          display: block;

          font-size: 21px;
          letter-spacing: 2px;
        }


        .login-logo small {
          display: block;

          font-size: 9px;
          letter-spacing: 3px;

          margin-top: 2px;

          color: rgba(255,255,255,.8);
        }


        .home-link {
          color: white;

          text-decoration: none;

          font-size: 14px;
          font-weight: 600;

          padding: 10px 16px;

          border-radius: 8px;

          background: rgba(0,0,0,.15);

          backdrop-filter: blur(10px);
        }


        /* MAIN */

        .login-container {
          position: relative;
          z-index: 2;

          flex: 1;

          width: 90%;
          max-width: 1200px;

          margin: 0 auto;

          display: grid;

          grid-template-columns:
            1fr
            460px;

          gap: 100px;

          align-items: center;

          padding:
            40px 0
            70px;

          box-sizing: border-box;
        }


        /* LEFT */

        .login-intro {
          max-width: 600px;
        }


        .intro-label {
          display: inline-block;

          padding: 8px 14px;

          border-radius: 30px;

          background: rgba(255,255,255,.2);

          backdrop-filter: blur(10px);

          color: white;

          font-size: 11px;

          letter-spacing: 3px;

          font-weight: 700;
        }


        .login-intro h1 {
          margin: 22px 0 0;

          color: white;

          font-size:
            clamp(
              50px,
              7vw,
              90px
            );

          line-height: .95;

          letter-spacing: -5px;

          font-weight: 900;
        }


        .login-intro h1 span {
          color: #ffd400;

          text-shadow:
            0 5px 20px rgba(0,0,0,.15);
        }


        .login-intro > p {
          max-width: 520px;

          margin:
            30px 0
            35px;

          color: white;

          font-size: 17px;

          line-height: 1.7;

          text-shadow:
            0 2px 8px rgba(0,0,0,.15);
        }


        .intro-points {
          display: flex;
          flex-direction: column;

          gap: 14px;
        }


        .intro-points div {
          color: white;

          display: flex;

          align-items: center;

          gap: 15px;

          font-size: 14px;

          font-weight: 600;
        }


        .intro-points span {
          color: #ffd400;

          font-size: 11px;

          font-weight: 900;
        }


        /* CARD */

        .login-card {
          background: rgba(255,255,255,.97);

          border-radius: 24px;

          padding: 42px;

          box-sizing: border-box;

          box-shadow:
            0 30px 90px
            rgba(0,0,0,.3),

            0 0 0 1px
            rgba(255,255,255,.5);
        }


        .card-label {
          color: #777;

          font-size: 10px;

          letter-spacing: 3px;

          font-weight: 800;
        }


        .login-card h2 {
          margin:
            18px 0
            7px;

          font-size: 34px;

          letter-spacing: -1px;
        }


        .card-description {
          margin:
            0 0
            28px;

          color: #777;

          font-size: 14px;
        }


        /* GOOGLE */

        .google-button {
          width: 100%;

          padding: 14px;

          border:
            1px solid #ddd;

          border-radius: 10px;

          background: white;

          color: #222;

          font-size: 14px;

          font-weight: 600;

          cursor: pointer;

          display: flex;

          align-items: center;

          justify-content: center;

          gap: 12px;

          transition: .2s;
        }


        .google-button:hover {
          background: #f7f7f7;

          transform:
            translateY(-1px);
        }


        .google-icon {
          font-size: 18px;

          font-weight: 900;

          color: #4285f4;
        }


        /* DIVIDER */

        .divider {
          display: flex;

          align-items: center;

          gap: 12px;

          margin: 24px 0;

          color: #aaa;

          font-size: 10px;

          font-weight: 700;
        }


        .divider::before,
        .divider::after {
          content: "";

          height: 1px;

          background: #ddd;

          flex: 1;
        }


        /* INPUT */

        .input-group {
          margin-bottom: 18px;
        }


        .input-group label {
          display: block;

          margin-bottom: 8px;

          color: #333;

          font-size: 12px;

          font-weight: 700;
        }


        .input-group input {
          width: 100%;

          box-sizing: border-box;

          padding: 15px;

          border:
            1px solid #ddd;

          border-radius: 10px;

          background: #fafafa;

          color: #111;

          outline: none;

          font-size: 14px;

          transition: .2s;
        }


        .input-group input:focus {
          border-color:
            #d6a900;

          background: white;

          box-shadow:
            0 0 0 3px
            rgba(255,200,0,.15);
        }


        /* LOGIN BUTTON */

        .login-button {
          width: 100%;

          padding: 16px;

          margin-top: 3px;

          border: 0;

          border-radius: 10px;

          background: #111;

          color: white;

          font-size: 14px;

          font-weight: 700;

          cursor: pointer;

          display: flex;

          align-items: center;

          justify-content: center;

          gap: 12px;

          transition: .2s;
        }


        .login-button:hover {
          background: #292929;

          transform:
            translateY(-1px);
        }


        .login-button span {
          font-size: 18px;
        }


        .login-button:disabled {
          opacity: .6;

          cursor: not-allowed;
        }


        /* ERROR */

        .login-error {
          margin-bottom: 18px;

          padding: 12px;

          border-radius: 8px;

          background: #fff0f0;

          border:
            1px solid #ffd0d0;

          color: #b00020;

          font-size: 13px;
        }


        /* REGISTER */

        .register-link {
          text-align: center;

          margin-top: 24px;

          color: #777;

          font-size: 13px;
        }


        .register-link a {
          color: #111;

          font-weight: 800;

          text-decoration: none;
        }


        /* FOOTER */

        .login-footer {
          position: relative;

          z-index: 2;

          text-align: center;

          padding: 18px;

          color: rgba(255,255,255,.9);

          font-size: 11px;

          text-shadow:
            0 1px 4px rgba(0,0,0,.2);
        }


        /* TABLET */

        @media (max-width: 900px) {

          .login-container {
            grid-template-columns: 1fr;

            gap: 35px;

            max-width: 650px;
          }


          .login-intro {
            text-align: center;

            margin: auto;
          }


          .login-intro > p {
            margin-left: auto;
            margin-right: auto;
          }


          .intro-points {
            display: none;
          }

        }


        /* MOBILE */

        @media (max-width: 600px) {

          .login-header {
            padding: 18px;
          }


          .home-link {
            font-size: 12px;
          }


          .login-container {
            width: 92%;

            padding-top: 20px;
          }


          .login-intro h1 {
            font-size: 52px;

            letter-spacing: -3px;
          }


          .login-intro > p {
            font-size: 14px;
          }


          .login-card {
            padding: 28px 22px;

            border-radius: 18px;
          }


          .login-card h2 {
            font-size: 28px;
          }

        }

      `}</style>
    </main>
  );
}