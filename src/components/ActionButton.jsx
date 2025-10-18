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

  const handleClick = () => {
    const msg = burst
      ? greetings[Math.floor(Math.random() * greetings.length)]
      : message || greetings[Math.floor(Math.random() * greetings.length)]
    if (ctx && ctx.showPopup) ctx.showPopup(msg)
    // Trigger burst effect if burst prop is true
    if (burst && window.dispatchEvent) {
      window.dispatchEvent(new CustomEvent('firework-burst'))
    }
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
