import React, { useState, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { UserContext } from "../App";
import { motion } from "framer-motion";
import ActionButton from "../components/ActionButton";
import api from '../lib/api';

const API_USERS = api.apiUrl('/api/users');

export default function Login() {
  const { setUser } = useContext(UserContext);
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const inviter = searchParams.get('from') || null;

  const submit = (e) => {
    e?.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) return alert("Please enter your name to proceed.");

    fetch(API_USERS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: cleaned, invitedBy: inviter })
    })
      .then((res) => res.ok ? res.json() : res.json().then((d) => Promise.reject(d)))
      .then((user) => {
        try {
          document.cookie = `diwaliUserId=${user._id}; path=/; max-age=${60 * 60 * 24 * 30}`;
        } catch (e) {
          console.warn('cookie write failed', e);
        }

        // ✅ Update user context and redirect
        setUser(user.name);
        const next = searchParams.get('next') || '/';
        navigate(next, { replace: true });
      })
      .catch(err => {
        console.warn('Failed to persist user:', err);
        setUser(cleaned);
        const next = searchParams.get('next') || '/';
        navigate(next, { replace: true });
      });
  };

  return (
    <div className="page" style={{ minHeight: "100vh", paddingTop: "12vh" }}>
      <motion.h1
        className="title"
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {inviter
          ? '🎉 You were invited — enter your name to continue'
          : '✨ Welcome — enter your name to start your Diwali celebration'}
      </motion.h1>

      <form
        onSubmit={submit}
        className="message-form"
        style={{ maxWidth: 480, margin: "18px auto", width: "92%" }}
      >
        <input
          type="text"
          placeholder="Your name (used when you share invites)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ textAlign: "center" }}
          required
        />
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 8 }}>
          <ActionButton text="Start" message="Welcome!" onClick={submit} />
        </div>
      </form>

      <p style={{ textAlign: "center", color: "#7a2b00", marginTop: 12 }}>
        This name will be saved as your user name and included in invite links you share.
      </p>
    </div>
  );
}
