import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { UserContext } from "../App";
import { motion } from "framer-motion";
import ActionButton from "../components/ActionButton";

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000'
const API_USERS = `${API_BASE.replace(/\/$/, '')}/api/users`

export default function Login() {
  const { setUser } = useContext(UserContext);
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams()

  const submit = (e) => {
    e?.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) return alert("Please enter your name to proceed.");

    // Save to backend (best-effort)
    const inviter = searchParams.get('from') || null
    fetch(API_USERS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: cleaned, invitedBy: inviter })
    }).catch(err => console.warn('Failed to persist user:', err))

    try { localStorage.setItem("diwaliUser", cleaned); } catch {}
    setUser(cleaned);

    const next = searchParams.get('next') || '/'
    navigate(next, { replace: true });
  };

  return (
    <div className="page" style={{ minHeight: "100vh", paddingTop: "12vh" }}>
      <motion.h1 className="title" initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        🪔 Welcome — Enter the name you'll share from
      </motion.h1>

      <form onSubmit={submit} className="message-form" style={{ maxWidth: 480, margin: "18px auto", width: "92%" }}>
        <input
          type="text"
          placeholder="Your name (used when you share invites)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ textAlign: "center" }}
          required
        />
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 8 }}>
          <ActionButton text="Start" message="Welcome!" />
          <button
            type="button"
            onClick={submit}
            style={{
              background: "linear-gradient(90deg,#ffb84d,#ff6b35)",
              color: "#fff",
              border: "none",
              padding: "10px 18px",
              borderRadius: 12,
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            Continue
          </button>
        </div>
      </form>

      <p style={{ textAlign: "center", color: "#7a2b00", marginTop: 12 }}>
        This name will be saved as your user name and included in invite links you share.
      </p>
    </div>
  );
}
