import React, { useEffect, useState } from 'react'

export default function TypingText({ lines = [], typingSpeed = 30, pause = 1200, loop = true, className = '', onFinished = null }) {
  const [lineIdx, setLineIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [display, setDisplay] = useState('')
  const finishedRef = React.useRef(false)

  // reset finished flag when lines change so onFinished can be called again for new content
  useEffect(() => {
    finishedRef.current = false
  }, [lines])

  useEffect(() => {
    if (!lines || lines.length === 0) return

    // typing effect per character
    if (charIdx <= lines[lineIdx].length) {
      const t = setTimeout(() => {
        setDisplay(lines[lineIdx].slice(0, charIdx))
        setCharIdx((c) => c + 1)
      }, typingSpeed)
      return () => clearTimeout(t)
    }

    // finished current line, pause then move to next
    const pauseT = setTimeout(() => {
      const next = (lineIdx + 1) % lines.length
      if (!loop && next === 0) {
        // call finished callback if provided, once
        if (!finishedRef.current && typeof onFinished === 'function') {
          finishedRef.current = true
          onFinished()
        }
        return
      }
      setLineIdx(next)
      setCharIdx(0)
      setDisplay('')
    }, pause)

    return () => clearTimeout(pauseT)
  }, [charIdx, lineIdx, lines, typingSpeed, pause, loop])

  return (
    <div className={`typing-text ${className}`} aria-live="polite">
      <span>{display}</span>
      <span className="typing-cursor">&nbsp;|</span>
    </div>
  )
}
