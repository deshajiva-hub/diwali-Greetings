import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SpecialVideo() {
  const videoRef = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.play().catch(() => {})

    const onEnded = () => {
      setTimeout(() => navigate(-1), 800) // go back shortly after video ends
    }
    v.addEventListener('ended', onEnded)
    return () => v.removeEventListener('ended', onEnded)
  }, [])

  return (
    <div className="page special" style={{ padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <video ref={videoRef} controls muted playsInline style={{ width: '90%', maxWidth: 900, borderRadius: 12 }}>
        {/* Public sample greeting video (pixabay sample) */}
        <source src="https://cdn.pixabay.com/vimeo/461781245/diwali-7670.mp4?width=1280&hash=1c9f6b9b1d" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  )
}
