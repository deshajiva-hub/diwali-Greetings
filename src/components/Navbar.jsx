import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import ParticleEffect from './ParticleEffect'

export default function Navbar() {
  const [showGift, setShowGift] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // 📝 Message used for display and timing (centralized)
  const giftMessage = `May your life be filled with
✨ the brightness of a thousand diyas,
🍯 the sweetness of every mithai,
💫 and infinite joy & prosperity!`;

  const handleGift = () => {
    setShowGift(true);
    setGiftOpened(false);
  };

  const handleOpenGift = () => {
    setGiftOpened(true);
    if (window.dispatchEvent) {
      window.dispatchEvent(new CustomEvent('firework-burst'));
    }

    // ⏳ Timing based on word count
    const wordCount = giftMessage.trim().split(/\s+/).length;
    const displayTime = Math.max(wordCount * 250, 4000); // At least 6 seconds

    setTimeout(() => setShowGift(false), displayTime);
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      <nav className="navbar">
        {/* LEFT */}
        <div className="nav-left">
          <Link to="/" className="brand">🪔 Happy Diwali</Link>
        </div>

        {/* CENTER - Gift */}
        <div className="nav-center-gift">
          <button
            className="gift-btn"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.8rem'
            }}
            onClick={handleGift}
          >
            🎁
          </button>
        </div>

        {/* RIGHT - Hamburger / Dropdown */}
        <div className="nav-right">
          <div className="nav-toggle" onClick={toggleMenu}>☰</div>
        </div>

        {/* Dropdown Menu */}
        <div className={`nav-dropdown ${menuOpen ? 'show-menu' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/animation" onClick={() => setMenuOpen(false)}>Animation</Link>
          <Link to="/special" onClick={() => setMenuOpen(false)}>Diwali </Link>
          <Link to="/secret" onClick={() => setMenuOpen(false)}>Special</Link>
        </div>
      </nav>

      {/* ✅ Gift Popup */}
      {showGift && (
        <div
          className="gift-overlay"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            height: '100vh',
            width: '100vw',
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            overflow: 'hidden',
            padding: '10px',
          }}
        >
          <div className="gift-box" role="dialog" aria-modal="true" style={{
            background: '#fffbe6',
            padding: '20px clamp(20px, 5vw, 40px)',
            borderRadius: '16px',
            width: '100%',
            maxWidth: 'min(90vw, 500px)',
            textAlign: 'center',
            position: 'relative',
            boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflowY: 'auto',
            maxHeight: '90vh'
          }}>
            {giftOpened && <ParticleEffect />}
            {!giftOpened ? (
              <>
                <span style={{
                  fontSize: 'clamp(2.2rem, 6vw, 3rem)',
                  marginBottom: 'clamp(10px, 2vw, 15px)'
                }}>🎁</span>
                <span style={{
                  fontSize: 'clamp(0.9rem, 2.3vw, 1.4rem)',
                  marginBottom: 'clamp(6px, 1.5vw, 8px)',
                  color: '#7a2b00'
                }}>Your Diwali gift is Ready!</span>
                <span style={{
                  fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
                  marginBottom: 'clamp(15px, 3vw, 20px)',
                  color: '#945e3d',
                  padding: '0 10px'
                }}>Click to reveal your surprise!</span>
                <button
                  style={{
                    margin: 'clamp(8px, 2vw, 10px) 0 0 0',
                    padding: 'clamp(12px, 2.5vw, 16px) clamp(25px, 5vw, 38px)',
                    borderRadius: 'clamp(18px, 4vw, 24px)',
                    background: 'linear-gradient(135deg, #ffb84d, #ff8c00)',
                    color: '#fff',
                    fontWeight: 'bold',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.8rem',
                    boxShadow: '0 4px 20px rgba(255,184,77,0.4)',
                    transition: 'transform 0.2s, box-shadow 0.2s'
                  }}
                  onClick={handleOpenGift}
                >
                  Open Gift
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowGift(false)}
                  aria-label="Close message"
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 15,
                    background: 'transparent',
                    border: 'none',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    color: '#000',
                    zIndex: 10
                  }}
                >
                  ❌
                </button>

                <span style={{
                  fontSize: 'clamp(3rem, 10vw, 4.5rem)',
                  marginBottom: 'clamp(10px, 2vw, 15px)',
                  animation: 'celebrate 0.5s ease, float 2s ease-in-out infinite'
                }}>🎉</span>

                <h2 style={{
                  fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                  color: '#7a2b00',
                  marginBottom: 'clamp(12px, 2vw, 20px)',
                  fontFamily: 'Merienda, cursive',
                  animation: 'glowText 2s ease-in-out infinite,fadeInup 4s',
                  padding: '0 10px',
                  textAlign: 'center',
                  position:"relative"
                }}>
                  Happy Diwali!
                </h2>

                <p style={{
                  fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                  color: '#945e3d',
                  lineHeight: '1.6',
                  width: '100%',
                  maxWidth: 'min(420px, 90%)',
                  margin: '0 auto',
                  padding: '0 clamp(10px, 2vw, 20px)',
                  animation: 'fadeInUp 4s ease-out',
                  whiteSpace: 'pre-line',
                  textAlign: 'center',
                  position:"relative"
                }}>
                  {giftMessage}
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
