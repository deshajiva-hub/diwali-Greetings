import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React from "react";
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

export default function App() {
  return (
    <Router>
      <PopupManager>
        <div
          className="app-container"
          style={{
            position: "relative",
            minHeight: "100vh",
            overflow: "hidden",
          }}
        >
          <ParticleEffect />
          <Navbar />
          <div className="content" style={{ position: "relative", zIndex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/animation" element={<Animation />} />
              <Route path="/special" element={<Special />} />
              <Route path="/special/video" element={<SpecialVideo />} />
              <Route path="/secret" element={<Secret />} />
              {/* <Route path="/wishes" element={<Messages />} /> */}
            </Routes>
          </div>
          <FireworksCanvas />
        </div>
        <Footer />
      </PopupManager>
    </Router>
  );
}
