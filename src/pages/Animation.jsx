import React from "react";
import { motion } from "framer-motion";
import "../App.css";
import ActionButton from "../components/ActionButton";

export default function Animation() {
  return (
    <div className="page">
      <motion.h1
        className="title"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        🎇 Light up your life with happiness! 🎇
      </motion.h1>

      <div className="fireworks">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="spark"
            animate={{ y: [-10, -100, 0], opacity: [1, 0, 0.5] }}
            transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
          />
        ))}
      </div>

      <motion.p
        className="message"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1.05, opacity: 1 }}
        transition={{ duration: 1.2, type: 'spring' }}
        style={{ fontFamily: 'Great Vibes, Merienda, cursive', color: '#c0392b', fontSize: '1.5rem', textShadow: '0 0 18px #ffd36b, 0 0 30px #ff9a00', background: 'rgba(255,249,230,0.7)', borderRadius: '14px', padding: '10px 14px', margin: '18px auto', maxWidth: '95vw' }}
      >
        Celebrate with colors, lights, and smiles!<br/>
        <span style={{ fontSize: '1.1rem', color: '#ff6a00', fontFamily: 'Frijole, cursive', textShadow: '0 0 8px #ffd36b' }}>✨ शुभ दीपावली ✨</span>
      </motion.p>
      <div style={{ marginTop: 18 }}>
        <ActionButton text="Burst" burst />
      </div>
    </div>
  );
}
