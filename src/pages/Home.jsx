import React, { useState, useEffect } from "react";
import { useSearchParams } from 'react-router-dom';
import { funnyShayaris } from "../funnyShayaris";
import { motion } from "framer-motion";
import ActionButton from "../components/ActionButton";
import SocialMediaPopup from "../components/SocialMediaPopup"; // Import the new popup


function Home() {
  const [searchParams] = useSearchParams();
  const inviter = searchParams.get('from');
  const [sender, setSender] = useState(inviter || "Desh Raj");
  const [shayariIdx, setShayariIdx] = useState(0);
  const [showShareModal, setShowShareModal] = useState(false); // New state to control modal visibility
  const [showSocialPopup, setShowSocialPopup] = useState(true); // State to control social media popup visibility


  useEffect(() => {
    const timer = setInterval(() => {
      setShayariIdx((i) => (i + 1) % funnyShayaris.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Function to handle share/copy
  const handleShareInvite = () => {
    const name = prompt("Enter your name to include in the invite:");
    if (!name || name.trim() === "") {
      alert("Name is required to share invite!");
      return;
    }

    const cleanName = name.trim();
    setSender(cleanName);

    const url =
      window.location.origin +
      window.location.pathname +
      `?from=${encodeURIComponent(cleanName)}`;

    // Open the share modal
    setShowShareModal(true);
  };

  // Function to handle WhatsApp share
  const shareViaWhatsApp = () => {
    const url =
      window.location.origin +
      window.location.pathname +
      `?from=${encodeURIComponent(sender)}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`🎉 ${sender} sends warm Diwali wishes! ${url}`)}`;
    window.open(whatsappUrl, "_blank");
    setShowShareModal(false); // Close modal after sharing
  };

  // Function to handle Facebook share
  const shareViaFacebook = () => {
    const url =
      window.location.origin +
      window.location.pathname +
      `?from=${encodeURIComponent(sender)}`;
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    window.open(facebookUrl, "_blank");
    setShowShareModal(false); // Close modal after sharing
  };

  // Function to copy the link
  const copyLink = () => {
    const url =
      window.location.origin +
      window.location.pathname +
      `?from=${encodeURIComponent(sender)}`;
    navigator.clipboard?.writeText(url);
    alert("Invite link copied!");
    setShowShareModal(false); // Close modal after copying
  };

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

      {/* Shayari box */}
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
            whiteSpace: 'pre-line',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          {funnyShayaris[shayariIdx].split(',').join('\n')}
        </motion.div>
      </div>

      {/* Greeting section */}
      <div className="sender-section">
        {inviter && (
          <div
            style={{
              background: '#fff3cd',
              padding: 8,
              borderRadius: 10,
              marginBottom: 10,
              color: '#7a2b00'
            }}
          >
            You were invited by <strong>{inviter}</strong>
          </div>
        )}

        <div
          style={{
            background: '#fffbe6',
            padding: '18px 14px',
            borderRadius: 14,
            boxShadow: '0 4px 12px #ffd36b22',
            maxWidth: 720,
            margin: '8px auto'
          }}
        >
          <p style={{ margin: 0, fontSize: '1.05rem', color: '#7a2b00' }}>
            ✨ Warm Diwali wishes from <strong>{sender}</strong> ✨
          </p>
          <p style={{ margin: '8px 0 0 0', color: '#945e3d' }}>
            May your life be filled with light, love and prosperity.
          </p>
        </div>

        <div
          style={{
            marginTop: 18,
            display: 'flex',
            gap: 8,
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <ActionButton
            text="Send a Spark"
            message={`${sender} sends warm Diwali wishes!`}
          />
          <button
            aria-label="Share invite"
            title="Share invite"
            onClick={handleShareInvite}
            style={{
              marginLeft: 8,
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.15rem',
              padding: 8
            }}
          >
            🔗
          </button>
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div
          className="share-modal"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <div
            className="share-modal-content"
            style={{
              background: '#fff',
              padding: 20,
              borderRadius: 12,
              width: '80%',
              maxWidth: '400px',
              textAlign: 'center',
              boxShadow: '0 2px 12px rgba(0, 0, 0, 0.3)',
            }}
          >
            <h3>Share the invite:</h3>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                marginTop: 20
              }}
            >
              <button
                onClick={shareViaWhatsApp}
                style={{
                  padding: '10px 15px',
                  backgroundColor: '#25d366',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 8,
                  cursor: 'pointer',
                }}
              >
                Share on WhatsApp
              </button>
              <button
                onClick={shareViaFacebook}
                style={{
                  padding: '10px 15px',
                  backgroundColor: '#1877f2',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 8,
                  cursor: 'pointer',
                }}
              >
                Share on Facebook
              </button>
              <button
                onClick={copyLink}
                style={{
                  padding: '10px 15px',
                  backgroundColor: '#25d366',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 8,
                  cursor: 'pointer',
                }}
              >
                Copy Link
              </button>
              <button
                onClick={() => setShowShareModal(false)}
                style={{
                  padding: '8px 12px',
                  backgroundColor: '#ff6b6b',
                  color: '#fff',
                  border: 'none',
                  borderRadius: 8,
                  marginTop: 10,
                  cursor: 'pointer',
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
          {/* Share Modal */}
      <SocialMediaPopup showPopup={showSocialPopup} onClose={() => setShowSocialPopup(false)} />
    </div>
  );
}

export default Home;
