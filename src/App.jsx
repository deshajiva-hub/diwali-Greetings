import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from "react-router-dom";
import React, { createContext, useState, useEffect } from 'react'
import Home from "./pages/Home";
import Animation from "./pages/Animation";
import Special from "./pages/Special";
import SpecialVideo from "./pages/SpecialVideo";
import Secret from "./pages/Secret";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Messages from "./pages/Messages";
import PopupManager from "./components/PopupManager";
import FireworksCanvas from "./components/FireworksCanvas";
import ParticleEffect from "./components/ParticleEffect";
import "./App.css";
import Login from "./pages/Login";

export const UserContext = createContext(null)

function RequireAuth({ children }) {
  const user = localStorage.getItem('diwaliUser')
  const location = useLocation()
  if (!user) {
    return <Navigate to={`/login?next=${encodeURIComponent(location.pathname + location.search)}`} replace />
  }
  return children
}

function App() {
  const [user, setUser] = useState(() => {
    try { return localStorage.getItem('diwaliUser') || null } catch { return null }
  })

  useEffect(() => {
    if (user) localStorage.setItem('diwaliUser', user)
  }, [user])

  return (
    <Router>
      <UserContext.Provider value={{ user, setUser }}>
        <PopupManager>
          <div className="app-container" style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
            <ParticleEffect />
            <Navbar />
            <div className="content" style={{ position: 'relative', zIndex: 1 }}>
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={<RequireAuth><Home /></RequireAuth>} />
                <Route path="/animation" element={<RequireAuth><Animation /></RequireAuth>} />
                <Route path="/special" element={<RequireAuth><Special /></RequireAuth>} />
                <Route path="/special/video" element={<RequireAuth><SpecialVideo /></RequireAuth>} />
                <Route path="/secret" element={<RequireAuth><Secret /></RequireAuth>} />
                <Route path="/wishes" element={<RequireAuth><Messages /></RequireAuth>} />
              </Routes>
            </div>
            <FireworksCanvas />
          </div>
          <Footer />
        </PopupManager>
      </UserContext.Provider>
    </Router>
  )
}

export default App;
