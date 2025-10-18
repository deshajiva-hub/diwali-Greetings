import React from "react";

export default function Footer() {
  return (
    <footer className="app-footer">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, maxWidth: 980, margin: '0 auto', padding: '10px 12px' }}>
        <div>✨ Created with love by <strong>Desh Raj</strong> ✨</div>
        <div style={{ fontSize: '0.95rem' }}>&copy; Ajiva Infotech</div>
      </div>
    </footer>
  );
}
