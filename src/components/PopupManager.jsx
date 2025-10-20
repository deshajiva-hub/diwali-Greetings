import React, { useState, useCallback, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export const PopupContext = React.createContext(null)

function PopupManager({ children }) {
  const [popups, setPopups] = useState([])
  const location = useLocation()

  // Recurring secret page popup (hide on /secret)
  useEffect(() => {
    if (location.pathname === '/secret') return
    // show recurring secret prompt every 7s, each lasting 4s (within requested ranges)
    const interval = setInterval(() => {
      const id = 'secret-' + Date.now().toString(36)
      setPopups((p) => [...p, { id, text: '✨ There is something special for you! Visit the Special page! ✨', type: 'secret' }])
      setTimeout(() => {
        setPopups((p) => p.filter(x => x.id !== id))
      }, 4000)
    }, 7000)
    return () => clearInterval(interval)
  }, [location.pathname])

  const showPopup = useCallback((text) => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2,8)
    setPopups([{ id, text }]) // Only one popup at a time
    // default popup duration 4s (within requested 3-5s window)
    setTimeout(() => {
      setPopups([])
    }, 4000)
  }, [])

  return (
    <PopupContext.Provider value={{ showPopup }}>
      {children}
      <div className="global-popups">
        {popups.map((p, i) => (
          <div key={p.id} className={`global-popup gp-${i % 3} ${p.type === 'secret' ? 'secret-popup' : ''}`}>
            {p.text}
          </div>
        ))}
      </div>
    </PopupContext.Provider>
  )
}

export default PopupManager


