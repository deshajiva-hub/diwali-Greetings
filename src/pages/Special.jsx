import React, { useState } from "react";
import { useNavigate } from 'react-router-dom'
import { motion } from "framer-motion";
import ActionButton from "../components/ActionButton";

export default function Special() {
  const [showGiftReady, setShowGiftReady] = useState(false);
  const navigate = useNavigate()
  return (
    <div className="page special">
      <motion.h1
        className="title"
        initial={{ rotateY: 180, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        💖 Special Wishes 💖
      </motion.h1>

      <motion.div
        className="card"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p>Let your heart glow brighter than the diyas!</p>
        <p>Spread love, share sweets, and enjoy every spark!</p>
        <div style={{ marginTop: 14 }}>
          <button
            style={{ background: '#ffb84d', color: '#fff', border: 'none', borderRadius: '12px', padding: '10px 22px', fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer', boxShadow: '0 2px 8px #ffd36b55' }}
            onClick={() => {
              // navigate to the video page which auto-plays and returns
              navigate('/special/video')
            }}
          >
            Watch Special
          </button>
        </div>
        {showGiftReady && (
          <div style={{ marginTop: 18, background: '#fffbe6', color: '#c0392b', borderRadius: '10px', padding: '10px 18px', fontWeight: 'bold', fontSize: '1.1rem', boxShadow: '0 2px 8px #ffd36b22', textAlign: 'center' }}>
            🎁 Gift is ready for you 👆.
          </div>
        )}
      </motion.div>
    </div>
  );
}
