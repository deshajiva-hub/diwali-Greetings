import React, { useState, useEffect } from "react";
import { funnyShayaris } from "../funnyShayaris";
import { motion } from "framer-motion";
import ActionButton from "../components/ActionButton";

function Home() {
  const [sender, setSender] = useState("Desh Raj");
  const [shayariIdx, setShayariIdx] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setShayariIdx((i) => (i + 1) % funnyShayaris.length);
    }, 8000); // Changed to 8 seconds for better readability
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="page">
      <motion.h1
        className="title"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        🪔 Happy Diwali! 🪔
      </motion.h1>

      <div className="shayari-container">
        <motion.div
          key={shayariIdx}
          className="shayari-slider"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 1 }}
          style={{ 
            margin: '18px auto',
            maxWidth: '98vw',
            fontSize: '0.92rem',
            background: '#fffbe6',
            borderRadius: '14px',
            boxShadow: '0 2px 12px #ffd36b22',
            padding: '30px 20px',
            color: '#7a2b00',
            minHeight: '48px',
            textAlign: 'center',
            whiteSpace: 'pre-line',  // This will respect line breaks
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          {funnyShayaris[shayariIdx].split(',').join('\n')}
        </motion.div>
      </div>

      <div className="sender-section">
        <p>This greeting is from:</p>
        <input
          type="text"
          value={sender}
          onChange={(e) => setSender(e.target.value)}
          placeholder="Enter your name"
        />
        <p className="from-text">✨ Sent by <strong>{sender}</strong> ✨</p>
        <div style={{ marginTop: 18 }}>
          <ActionButton text="Send a Spark" message={`🪔 ${sender} sends warm Diwali wishes!`} />
        </div>
      </div>
    </div>
  );
}

export default Home;
