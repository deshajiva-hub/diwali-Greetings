import React, { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { PopupContext } from "../components/PopupManager";

export default function Secret() {
  const [code, setCode] = useState("");
  const [access, setAccess] = useState(false);
  const [popups, setPopups] = useState([]);
  const [page, setPage] = useState(0);
  const quotes = [
    "You are the spark that lights up my Diwali. Thank you for being so special!",
    "Your kindness and love make every moment brighter. You are truly one in a million!",
    "Wishing you a Diwali as wonderful as you are. You deserve all the happiness in the world!"
  ];

  const correctCode = "Iloveyou";

  const handleAccess = () => {
    if (code === correctCode) {
      setAccess(true);
      // Start recurring popups sequence
      showPopupSequence()
    } else {
      alert("Wrong code! Try again 😊");
    }
  };

  // show messages first then show next after the popup fades; repeat every 4-5s
  const showPopupSequence = () => {
    let i = 0
    const seq = () => {
      if (!access && i > 0) return // stop if locked again
      showPopup(quotes[i % quotes.length])
      i++
      setTimeout(seq, 4500)
    }
    seq()
  }

  const showPopup = (text) => {
    setPopups((prev) => [...prev, text]);
    setTimeout(() => {
      setPopups((prev) => prev.slice(1));
    }, 3000);
  };

  const handleCracker = () => {
    // Show popup and trigger burst
    showPopup('🎇 Crack! Wishing you joy!');
    if (window.dispatchEvent) {
      window.dispatchEvent(new CustomEvent('firework-burst'));
    }
  };

  return (
    <div className="page">
      {!access ? (
        <div>
          <h2>🔐 Enter Secret Code to Unlock</h2>
          <input
            type="password"
            placeholder="Enter secret code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ marginBottom: '14px' }}
          />
          <button onClick={handleAccess}>Unlock</button>
        </div>
      ) : (
        <div className="secret-content">
          <motion.h1
            className="title"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring" }}
          >
            🪔 Happy Diwali, My Special One! 🪔
          </motion.h1>
          <div style={{ minHeight: 140 }}>
            {/* The page shows messages automatically via popups; keep a static area to display the latest quote */}
            <p className="message">{quotes[page]}</p>
          </div>

          {popups.map((msg, i) => (
            <motion.div key={i} className="popup" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              {msg}
            </motion.div>
          ))}

          <p style={{ marginTop: 18 }}>
            <small>Tap the button to send a little cracker!</small>
          </p>
          <div style={{ marginTop: 10 }}>
            <button onClick={handleCracker}>Light Cracker</button>
          </div>
        </div>
      )}
    </div>
  );
}
