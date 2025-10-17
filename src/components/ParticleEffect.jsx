import React, { useEffect, useRef } from 'react';
import './ParticleEffect.css';
const ParticleEffect = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let W, H;
    let particles = [];
    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    const rand = (a, b) => Math.random() * (b - a) + a;
    class Spark {
      constructor() { this.reset(); }
      reset() {
        this.x = rand(0, W);
        this.y = rand(0, H);
        this.s = rand(1, 3);
        this.a = rand(0.3, 1);
        this.c = ['#FFD166', '#FFB347', '#FF6A00'][Math.floor(rand(0, 3))];
        this.vy = rand(-0.5, -1.5);
      }
      update() {
        this.y += this.vy;
        if (this.y < 0) this.y = H;
      }
      draw() {
        ctx.beginPath();
        ctx.fillStyle = this.c;
        ctx.globalAlpha = this.a;
        ctx.arc(this.x, this.y, this.s, 0, 2 * Math.PI);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    const init = () => {
      particles = [];
      for (let i = 0; i < 120; i++) particles.push(new Spark());
    };
    const loop = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(loop);
    };
    resize();
    init();
    loop();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);
  return <canvas ref={canvasRef} className="particle-canvas"></canvas>;
};
export default ParticleEffect;
