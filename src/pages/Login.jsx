import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../App";
import { motion } from "framer-motion";
import ActionButton from "../components/ActionButton";

export default function Login() {
  const { setUser } = useContext(UserContext);
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e?.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) return alert("Please enter your name to proceed.");
    try {
      localStorage.setItem("diwaliUser", cleaned);
    } catch {}
    setUser(cleaned);
    navigate("/", { replace: true });
  };

  return (
    <div className="page" style={{ minHeight: "100vh", paddingTop: "12vh" }}>
      <motion.h1 className="title" initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        🪔 Welcome — Please enter your name
      </motion.h1>

      <form onSubmit={submit} className="message-form" style={{ maxWidth: 480, margin: "18px auto", width: "92%" }}>
        <input
          type="text"
          placeholder="Enter your display name"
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
        This name will be used as the sender when you send or share your Diwali link.
      </p>
    </div>
  );
}
