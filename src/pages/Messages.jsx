import React, { useState, useEffect, useRef, useContext } from "react";
import { UserContext } from "../App";
import { motion } from "framer-motion";
import ActionButton from "../components/ActionButton";

export default function Messages() {
  const { user } = useContext(UserContext);
  const [name, setName] = useState(user || "");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [showThanks, setShowThanks] = useState(false);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [showList, setShowList] = useState(false);
  const carouselRef = useRef();

  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";
  const API_URL = `${API_BASE.replace(/\/$/, "")}/api/messages`;

  const fetchMessages = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error("Failed to fetch messages:", err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    try {
      const payload = { name: name || user || "Anonymous", message };
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to send message");
      await fetchMessages();
      setShowThanks(true);
      setTimeout(() => setShowThanks(false), 2000);
      setName("");
      setMessage("");
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (messages.length < 2) return;
    const timer = setTimeout(() => {
      setCarouselIdx((i) => (i + 1) % messages.length);
    }, 6000);
    return () => clearTimeout(timer);
  }, [carouselIdx, messages.length]);

  return (
    <div className="page messages-page" style={{ background: "radial-gradient(circle at left, #fffbe6 60%, #ffe9a8 100%)" }}>
      <motion.h1 className="title" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        💬 Diwali Wishes Wall 💬
      </motion.h1>

      <form className="message-form" onSubmit={handleSubmit}>
        <input type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <textarea placeholder="Your Message" value={message} onChange={(e) => setMessage(e.target.value)} required />
        <ActionButton type="submit" text="Send Wish" message="Your wish is sent!" />
      </form>

      {showThanks && <div className="popup temp-popup">Thank you for sharing your wish! 🎉</div>}

      <button
        style={{ margin: "10px auto 18px auto", padding: "8px 18px", borderRadius: "12px", background: "#ffd36b", color: "#7a2b00", fontWeight: "bold", border: "none", cursor: "pointer", fontSize: "1rem", boxShadow: "0 2px 8px #ffd36b55", display: "block" }}
        onClick={() => setShowList((v) => !v)}
      >
        {showList ? "Hide Wishes List" : "Show All Wishes"}
      </button>

      {showList ? (
        <div style={{ maxHeight: "260px", overflowY: "auto", width: "100%", margin: "0 auto", padding: "0 2px", background: "rgba(255,249,230,0.7)", borderRadius: "14px", boxShadow: "0 2px 12px #ffd36b22", textAlign: "left" }}>
          {messages.length === 0 ? (
            <p style={{ textAlign: "center", fontSize: "0.9rem", color: "#b95c00", margin: "12px 0" }}>No wishes yet. Be the first to send one!</p>
          ) : (
            messages.map((msg, i) => (
              <div key={i} className={`message-card${msg.message.length > 80 ? " long" : ""}`} style={{ margin: "10px auto", fontSize: "0.95em", padding: "10px 8px", borderRadius: "10px", maxWidth: "98vw", wordBreak: "break-word", background: "#fffbe6", boxShadow: "0 2px 8px #ffd36b22" }}>
                <div className="msg-header" style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", fontSize: "0.85em", gap: "8px", flexWrap: "wrap" }}>
                  <span className="msg-name" style={{ fontWeight: "bold", color: "#c0392b" }}>{msg.name}</span>
                  <span className="msg-time" style={{ color: "#b95c00", fontSize: "0.8em" }}>{msg.time}</span>
                </div>
                <div className="msg-body" style={{ marginTop: "2px", fontSize: "0.95em", wordBreak: "break-word" }}>{msg.message}</div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="messages-carousel" ref={carouselRef}>
          {messages.length === 0 ? (
            <p>No wishes yet. Be the first to send one!</p>
          ) : (
            messages.map((msg, i) => (
              <div key={i} className={`carousel-message message-card${msg.message.length > 80 ? " long" : ""}`} style={{ opacity: i === carouselIdx ? 1 : 0, zIndex: i === carouselIdx ? 2 : 1, transform: i === carouselIdx ? "scale(1)" : "scale(0.95)", fontSize: "0.95em", padding: "10px 8px", borderRadius: "10px", maxWidth: "98vw", wordBreak: "break-word", background: "#fffbe6", boxShadow: "0 2px 8px #ffd36b22" }}>
                <div className="msg-header" style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", fontSize: "0.85em", gap: "8px", flexWrap: "wrap" }}>
                  <span className="msg-name" style={{ fontWeight: "bold", color: "#c0392b" }}>{msg.name}</span>
                  <span className="msg-time" style={{ color: "#b95c00", fontSize: "0.8em" }}>{msg.time}</span>
                </div>
                <div className="msg-body" style={{ marginTop: "2px", fontSize: "0.95em", wordBreak: "break-word" }}>{msg.message}</div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
