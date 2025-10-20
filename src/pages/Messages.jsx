import React from "react";
import { motion } from "framer-motion";
import TypingText from '../components/TypingText'

export default function Messages() {
  return (
    <div className="page messages-page" style={{ background: "radial-gradient(circle at left, #fffbe6 60%, #ffe9a8 100%)" }}>
      <motion.h1 className="title" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        🪔 About Diwali 🪔
      </motion.h1>

      <div style={{ marginTop: 18, width: '100%', maxWidth: 820, marginLeft: 'auto', marginRight: 'auto', textAlign: 'center' }}>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
          <img src="/assets/diwali_lamp.svg" alt="Diwali lamp" style={{ width: 260, maxWidth: '45%', borderRadius: 14, boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }} />
          <div style={{ flex: '1 1 320px', textAlign: 'left' }}>
            <TypingText
              lines={[
                'Diwali — the Festival of Lights — celebrates the victory of light over darkness and good over evil.',
                'Families light diyas, share sweets, and remember ancient stories of courage and homecomings.',
                'It is a time to forgive, be grateful, and welcome prosperity and hope into our homes.'
              ]}
              typingSpeed={36}
              pause={1400}
            />
          </div>
        </div>
        <p style={{ marginTop: 14, color: '#7a2b00', fontWeight: 600 }}>Enjoy this brief note about Diwali.</p>
      </div>
    </div>
  );
}
