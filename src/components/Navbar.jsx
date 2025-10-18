import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import ParticleEffect from './ParticleEffect'

export default function Navbar() {
  const [showGift, setShowGift] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // dropdown toggle

  const handleGift = () => {
    setShowGift(true);
    setGiftOpened(false);
  };

  const handleOpenGift = () => {
    setGiftOpened(true);
    if (window.dispatchEvent) {
      window.dispatchEvent(new CustomEvent('firework-burst'));
    }
    // Keep the gift visible a bit longer so the celebratory message stays (7s)
    setTimeout(() => setShowGift(false), 7000);
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <>
      <nav className="navbar">
        {/* LEFT */}
        <div className="nav-left">
          <Link to="/" className="brand">🪔 Diwali Card</Link>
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
          <Link to="/special" onClick={() => setMenuOpen(false)}>Special</Link>
          <Link to="/secret" onClick={() => setMenuOpen(false)}>Secret</Link>
          <Link to="/wishes" onClick={() => setMenuOpen(false)}>Wishes</Link>
        </div>
      </nav>

      {/* ✅ Gift Popup */}
      {showGift && (
        <div className="gift-overlay">
          <div className="gift-box" role="dialog" aria-modal="true">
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
                <span style={{
                  fontSize: 'clamp(3rem, 10vw, 4.5rem)',
                  marginBottom: 'clamp(10px, 2vw, 15px)',
                  animation: 'celebrate 0.5s ease, float 2s ease-in-out infinite'
                }}>🎉</span>
                <h2 style={{
                  fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                  color: '#7a2b00',
                  margin: '0 0 clamp(10px, 2vw, 15px) 0',
                  fontFamily: 'Merienda, cursive',
                  animation: 'glowText 2s ease-in-out infinite',
                  padding: '0 10px'
                }}>
                  Happy Diwali!
                </h2>
                <span style={{
                  fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                  color: '#945e3d',
                  lineHeight: '1.6',
                  width: '100%',
                  maxWidth: 'min(400px, 90%)',
                  margin: '0 auto',
                  padding: '0 clamp(10px, 2vw, 20px)',
                  animation: 'fadeInUp 1s ease-out'
                }}>
                  May your life be filled with<br />
                  ✨ The brightness of a thousand diyas<br />
                  🍯 The sweetness of every mithai<br />
                  💫 And infinite joy & prosperity!
                </span>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
