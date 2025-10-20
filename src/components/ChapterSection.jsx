import React, { useRef, useEffect, useState } from 'react'
import TypingText from './TypingText'
import { motion } from 'framer-motion'

export default function ChapterSection({ index = 0, title = '', lines = [], img = '', imgAlt = '', typingSpeed = 36, pause = 1200, onImageLoaded = null, onFinished = null }) {
  const leftImage = index % 2 === 0
  const ref = useRef()
  const [visible, setVisible] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      })
    }, { rootMargin: '120px' })
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [ref])

  const handleImgLoad = () => {
    setImgLoaded(true)
    if (typeof onImageLoaded === 'function') onImageLoaded()
  }

  return (
    <motion.section
      ref={ref}
      className={`chapter-section fixed-height chapter-${index} ${leftImage ? 'left-image' : 'right-image'}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{ display: 'flex', gap: 24, alignItems: 'center', margin: '36px 0', flexWrap: 'nowrap', justifyContent: 'center' }}
    >
      {/* Render image first so on small screens image naturally appears above text */}
      {img ? (
  <div className="chapter-img-wrap">
          {visible ? (
            !imgError ? (
              <img
                src={img}
                alt={imgAlt}
                onLoad={handleImgLoad}
                onError={() => { setImgError(true); setImgLoaded(true) }}
                className={`chapter-img ${imgLoaded ? 'visible' : ''}`}
              />
            ) : (
              <div className="img-fallback" role="img" aria-label="image placeholder">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10" stroke="#b57700" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/><path d="M22 12c0-5.52-4.48-10-10-10" stroke="#b57700" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
            )
            ) : (
            <div style={{ width: '100%', height: '100%', borderRadius: 12, background: 'linear-gradient(90deg,#fff7d6,#fff4d9)' }} />
          )}
        </div>
      ) : null}

      <div className="chapter-text">
        <h3 style={{ margin: '0 0 8px 0', color: '#c0392b' }}>{title}</h3>
        <TypingText lines={lines} typingSpeed={typingSpeed} pause={pause} loop={false} onFinished={onFinished} />
      </div>
    </motion.section>
  )
}
