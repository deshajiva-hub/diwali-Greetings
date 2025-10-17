import React, { useRef, useEffect } from 'react'

// Lightweight canvas fireworks effect
export default function FireworksCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)
    let particles = []

    function rand(min, max) { return Math.random() * (max - min) + min }

    function createFirework(x, y) {
      const count = 24 + Math.floor(Math.random() * 36)
      for (let i = 0; i < count; i++) {
        particles.push({
          x,
          y,
          vx: Math.cos((i / count) * Math.PI * 2) * rand(1, 5),
          vy: Math.sin((i / count) * Math.PI * 2) * rand(1, 5),
          life: rand(40, 100),
          color: `hsl(${Math.floor(rand(0, 360))} 90% ${rand(50,70)}%)`
        })
      }
    }

    function animate() {
      ctx.clearRect(0,0,w,h)
      for (let i = particles.length -1; i >=0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.06 // gravity
        p.vx *= 0.99
        p.life -= 1
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, Math.max(0.6, p.life / 20), 0, Math.PI*2)
        ctx.fill()
        if (p.life <= 0) particles.splice(i,1)
      }
      requestAnimationFrame(animate)
    }

    let interval = setInterval(() => {
      createFirework(rand(50, w-50), rand(80, h/2))
    }, 900)

    // Listen for burst events
    function burstHandler() {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          createFirework(rand(50, w-50), rand(80, h/2))
        }, i * 120)
      }
    }
    window.addEventListener('firework-burst', burstHandler)

    animate()

    function onResize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight }
    window.addEventListener('resize', onResize)

    return () => {
      clearInterval(interval)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('firework-burst', burstHandler)
    }
  }, [])

  return (
    <canvas ref={ref} className="fireworks-canvas" />
  )
}
