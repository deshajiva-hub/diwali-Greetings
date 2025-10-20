import React, { useContext } from 'react'
import { motion } from 'framer-motion'
import { PopupContext } from './PopupManager'

const greetings = [
  "🪔 Wishing you a sparkling Diwali!",
  "🎆 May your life burst with joy!",
  "💛 Happiness and light to you!",
  "🎉 Celebrate with love and laughter!",
  "🌟 Shine bright this Diwali!",
  "🍬 Sweet moments ahead!",
  "🪔 Warm wishes from all of us!",
  "🎇 Crackers of happiness for you!"
]

export default function ActionButton({ text = 'Wish', message = 'Happy Diwali!', burst = false, type }) {
  const ctx = useContext(PopupContext)
  const API_MESSAGES = (import.meta.env.VITE_API_BASE || 'http://169.149.227.181:5000').replace(/\/$/, '') + '/api/messages'

  const handleClick = () => {
    const msg = burst
      ? greetings[Math.floor(Math.random() * greetings.length)]
      : message || greetings[Math.floor(Math.random() * greetings.length)]
    // If message contains a pattern like "<Name> sends...", render the name in bold in the popup
    let popupContent = msg
    const match = typeof msg === 'string' && msg.match(/^(.*?)\s+sends?/i)
    if (match) {
      const namePart = match[1]
      const rest = msg.slice(match[0].length)
      popupContent = (<span><strong>{namePart}</strong>{rest}</span>)
    }
    if (ctx && ctx.showPopup) ctx.showPopup(popupContent)
    // Trigger burst effect if burst prop is true
    if (burst && window.dispatchEvent) {
      window.dispatchEvent(new CustomEvent('firework-burst'))
    }
    // Persist message to backend (best-effort)
    // Persist message to backend: try to extract name from the message text
    try {
      let nameToSave = 'Anonymous'
      if (match) nameToSave = match[1]
      else {
        // try to read from cookie-backed user
        const m = document.cookie.match(/(?:^|; )diwaliUserId=([^;]+)/)
        if (m) nameToSave = 'Friend'
      }
      fetch(API_MESSAGES, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameToSave, message: msg })
      }).catch(() => {})
    } catch (e) {}
  }

  return (
    <motion.button
      type={type}
      whileTap={{ scale: 0.95 }}
      className="action-btn"
      onClick={handleClick}
    >
      {text}
    </motion.button>
  )
}
