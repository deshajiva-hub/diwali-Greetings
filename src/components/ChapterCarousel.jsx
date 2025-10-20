import React, { useState, useEffect } from 'react'
import ChapterSection from './ChapterSection'

export default function ChapterCarousel({ chapters = [], initialIndex = 0, onFinished = null }) {
  const [index, setIndex] = useState(initialIndex)
  const [advanceKey, setAdvanceKey] = useState(0)

  useEffect(() => {
    if (!chapters || chapters.length === 0) return
  }, [chapters])

  // no-op image-loaded handler (kept for backwards-compatible ChapterSection prop)
  const onImageLoaded = () => {}

  useEffect(() => {
    if (!chapters || chapters.length === 0) return
    // fallback advance if TypingText does not call onFinished: compute time based on text length
    const chapter = chapters[index]
  const lines = (chapter && chapter.lines) ? chapter.lines : ['']
  const typingSpeed = chapter.typingSpeed || 36
  const pause = chapter.pause || 1200
  // sum of each line typing time + pauses between lines
  const approx = lines.reduce((sum, l) => sum + (l.length * typingSpeed), 0) + Math.max(0, (lines.length - 1)) * pause + 500
  const fallback = Math.min(20000, Math.max(3000, approx))
    let t = setTimeout(() => {
      setIndex((i) => (i + 1) % chapters.length)
    }, fallback)
    return () => clearTimeout(t)
  }, [index, chapters.length, advanceKey])

  // callback passed to ChapterSection -> TypingText to advance when typing finishes
  const handleFinished = () => {
    // bump a key to cancel the fallback timer and advance immediately
    setAdvanceKey((k) => k + 1)
    setIndex((i) => (i + 1) % chapters.length)
  }

  if (!chapters || chapters.length === 0) return null

  return (
    <div className="chapter-carousel" style={{ position: 'relative', height: "80vh" }}>
      {chapters.map((c, i) => (
        <div key={i} style={{ display: i === index ? 'block' : 'none' }}>
          <ChapterSection
            index={i}
            title={c.title}
            lines={c.lines}
            img={c.img}
            imgAlt={c.imgAlt}
            typingSpeed={c.typingSpeed}
            pause={c.pause}
            onImageLoaded={onImageLoaded}
            onFinished={i === index ? handleFinished : null}
          />
        </div>
      ))}
    </div>
  )
}
