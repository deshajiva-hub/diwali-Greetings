import React, { useState, useCallback, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export const PopupContext = React.createContext(null)

function PopupManager({ children }) {
  const [popups, setPopups] = useState([])
  const location = useLocation()

  // Recurring secret page popup (hide on /secret)
  useEffect(() => {
    if (location.pathname === '/secret') return
    const interval = setInterval(() => {
      const id = 'secret-' + Date.now().toString(36)
      setPopups((p) => [...p, { id, text: '✨ There is something special for you! Visit the Secret page! ✨', type: 'secret' }])
      setTimeout(() => {
        setPopups((p) => p.filter(x => x.id !== id))
      }, 4000)
    }, 10000)
    return () => clearInterval(interval)
  }, [location.pathname])

  const showPopup = useCallback((text) => {
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2,8)
    setPopups([{ id, text }]) // Only one popup at a time
    setTimeout(() => {
      setPopups([])
    }, 1200)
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


