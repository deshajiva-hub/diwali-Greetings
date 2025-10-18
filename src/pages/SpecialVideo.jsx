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
      <video ref={videoRef} controls style={{ width: '90%', maxWidth: 900, borderRadius: 12 }}>
        {/* You should replace the source with a hosted mp4 or external video URL */}
        <source src="/assets/diwali_short.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  )
}
