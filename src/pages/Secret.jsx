import React, { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import TypingText from '../components/TypingText'

export default function Secret() {
  const [code, setCode] = useState("");
  const [access, setAccess] = useState(false);
  const [popups, setPopups] = useState([]);
  const [page, setPage] = useState(0);
  const quotes = [
    "You are the spark that lights up my Diwali. Thank you for being so special!",
    "Your kindness and love make every moment brighter. You are truly one in a million!",
    "Wishing you a Diwali as wonderful as you are. You deserve all the happiness in the world!",
    "To my special one — your smile lights up my life more than a thousand diyas.",
    "Forever grateful for you — this Diwali is brighter because of you."
  ];
  // No external wishes shown here — Secret page contains curated, personal quotes only.

  const correctCode = "Happy Diwali";

  const handleAccess = () => {
    if (code.trim().toLowerCase() === correctCode.toLowerCase()) {
      setAccess(true);
      showPopupSequence();
    } else {
      alert("Wrong code! Try again 😊");
    }
  };

  // recurring popups sequence (shorter cadence for a warm reveal)
  const showPopupSequence = () => {
    let i = 0;
    const seq = () => {
      if (!access && i > 0) return;
      setPopups((p) => [...p, quotes[i % quotes.length]]);
      setTimeout(() => setPopups((p) => p.slice(1)), 3500);
      i++;
      setTimeout(seq, 4200);
    };
    seq();
  }

  const handleCracker = () => {
    showPopup('🎇 Crack! Wishing you joy!');
    if (window.dispatchEvent) window.dispatchEvent(new CustomEvent('firework-burst'));
  };

  return (
    <div className="page">
      {!access ? (
        <div>
          <h2>🔐 Enter Happy Diwali to Unlock</h2>
          <input
          className="happy-diwali-enter"
            type="password"
            placeholder="Enter Happy Diwali"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ marginBottom: '14px' }}
          />
          <button onClick={handleAccess}>Unlock</button>
        </div>
      ) : (
        <div className="secret-content">
            <motion.h1 className="title" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring" }}>
              🪔 Happy Diwali, My Special One! 🪔
            </motion.h1>

            <div style={{ width: '100%', maxWidth: 820, marginTop: 12 }}>
              <div style={{ display: 'flex', gap: 18, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
                <div style={{ flex: '0 0 220px', display: 'flex', justifyContent: 'center' }}>
                  <img src="/assets/special_diya.png" alt="Special Diya" style={{ width: 220, height: 220, objectFit: 'cover', borderRadius: 12, boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }} />
                </div>
                <div style={{ flex: '1 1 420px', minWidth: 260, maxWidth: '56ch' }}>
                  <TypingText lines={quotes} typingSpeed={40} pause={1600} loop={true} />
                </div>
              </div>
              <div style={{ marginTop: 12, background: '#fff9e6', padding: 12, borderRadius: 12 }}>
                <strong style={{ color: '#c0392b' }}>For my special one</strong>
                <p style={{ margin: '6px 0 0 0' }}>These short notes are just for you — more intimate than the public wall.</p>
              </div>
            </div>

          {popups.map((msg, i) => (
            <motion.div key={i} className="popup" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
              {msg}
            </motion.div>
          ))}
{/* 
          <p style={{ marginTop: 18 }}>
            <small>Tap the button to send a little cracker!</small>
          </p>
          <div style={{ marginTop: 10 }}>
            <button onClick={handleCracker}>Light Cracker</button>
          </div> */}
        </div>
      )}
    </div>
  );
}
