import React from "react";

// Social media links
const socialLinks = {
  facebook: "https://www.facebook.com/deshhu.10bbz",
  instagram: "https://www.instagram.com/desh__u?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  linkedin: "https://www.linkedin.com/in/desh-raj-6b576b327/",
};

function SocialMediaPopup({ showPopup, onClose }) {
  if (!showPopup) return null; // Don't render if popup isn't shown

  return (
    <div
      className="social-media-popup-overlay"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
      onClick={onClose}
    >
      <div
        className="social-media-popup"
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          width: "80%",
          maxWidth: "400px",
          textAlign: "center",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
        }}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the popup
      >
        <h3>Connect with me on Social Media</h3>
        <div style={{ marginTop: "20px", display: "flex", gap: "12px", justifyContent: "center" }}>
          <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" >
            <i class="fa-brands fa-facebook" style={linkStyle}></i>
          </a>
          <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer">
            <i class="fa-brands fa-instagram" style={linkStyle}></i>
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
           <i class="fa-brands fa-square-linkedin" style={linkStyle}></i>
          </a>
        </div>
        <button
          onClick={onClose}
          style={{
            marginTop: "20px",
            padding: "11px 32px",
            backgroundColor: "#ff6b6b",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}

// Inline styles for social media links
const linkStyle = {
//   padding: "10px 15px",
  backgroundColor: "#e18625ff",
  color: "#fff",
  textDecoration: "none",
  borderRadius: "50%",
  cursor: "pointer",
  height: "40px",
  width: "40px",
  alignContent: "center",
  textAlign: "center",
  alignItems: "center",
};

export default SocialMediaPopup;
