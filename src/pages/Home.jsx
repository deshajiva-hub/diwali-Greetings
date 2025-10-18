import React, { useState, useEffect, useContext } from "react";
import { useSearchParams } from 'react-router-dom'
import { UserContext } from '../App'
import { funnyShayaris } from "../funnyShayaris";
import { motion } from "framer-motion";
import ActionButton from "../components/ActionButton";

function Home() {
  const { user } = useContext(UserContext)
  const [searchParams] = useSearchParams()
  const inviter = searchParams.get('from')
  // If the page was opened via an invite, show inviter as the sender; otherwise default to user's own name
  const [sender, setSender] = useState(inviter || user || "Desh Raj");
  const [shayariIdx, setShayariIdx] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setShayariIdx((i) => (i + 1) % funnyShayaris.length);
  }, 6000); // rotate every 6 seconds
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
        {inviter && (
          <div style={{ background: '#fff3cd', padding: 8, borderRadius: 10, marginBottom: 10, color: '#7a2b00' }}>
            You were invited by <strong>{inviter}</strong>
          </div>
        )}

        {/* Greeting banner with sender name */}
        <div style={{ background: '#fffbe6', padding: '18px 14px', borderRadius: 14, boxShadow: '0 4px 12px #ffd36b22', maxWidth: 720, margin: '8px auto' }}>
          <p style={{ margin: 0, fontSize: '1.05rem', color: '#7a2b00' }}>
            ✨ Warm Diwali wishes from <strong>{inviter || user || 'A Friend'}</strong> ✨
          </p>
          <p style={{ margin: '8px 0 0 0', color: '#945e3d' }}>May your life be filled with light, love and prosperity.</p>
        </div>

        <div style={{ marginTop: 18 }}>
          <ActionButton text="Send a Spark" message={`🪔 ${inviter || user || 'A Friend'} sends warm Diwali wishes!`} />
          <button
            onClick={() => {
              const sharer = user || 'Friend'
              const url = window.location.origin + window.location.pathname + `?from=${encodeURIComponent(sharer)}`
              navigator.clipboard?.writeText(url)
              alert('Invite link copied!')
            }}
            style={{ marginLeft: 8 }}
          >
            Share Invite
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
