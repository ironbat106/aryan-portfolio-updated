"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
  tint: string;
  depth: number;
};

type Dust = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
};

export default function SpaceBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let raf = 0;
    let scrollY = window.scrollY;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const tints = ["#f6f2e8", "#ffe2a8", "#d7e8ff", "#c9ff4d", "#ffd08a"];
    const starCount = Math.min(180, Math.max(90, Math.floor((width * height) / 9000)));
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.45 + 0.35,
      alpha: Math.random() * 0.65 + 0.2,
      speed: Math.random() * 0.0014 + 0.0004,
      phase: Math.random() * Math.PI * 2,
      tint: tints[Math.floor(Math.random() * tints.length)],
      depth: Math.random() * 0.3 + 0.05,
    }));

    const dustCount = 46;
    const dust: Dust[] = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.14 + 0.05,
      vy: -Math.random() * 0.12 - 0.03,
      r: Math.random() * 1.9 + 0.6,
      alpha: Math.random() * 0.26 + 0.06,
    }));

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Stars with gentle parallax and twinkle
      for (const s of stars) {
        const py = ((s.y - scrollY * s.depth) % height + height) % height;
        const twinkle = prefersReduced
          ? s.alpha
          : s.alpha * (0.68 + 0.32 * Math.sin(time * s.speed * 4 + s.phase));
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(s.x, py, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.35) {
          ctx.globalAlpha = twinkle * 0.32;
          ctx.beginPath();
          ctx.arc(s.x, py, s.r * 3.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Drifting golden spice / Astrophage dust motes
      for (const d of dust) {
        if (!prefersReduced) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x > width + 10) d.x = -10;
          if (d.x < -10) d.x = width + 10;
          if (d.y < -10) d.y = height + 10;
        }
        ctx.globalAlpha = d.alpha;
        ctx.fillStyle = "#e5b869";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        raf = window.requestAnimationFrame(render);
      }
    };

    raf = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="space-backdrop" aria-hidden="true">
      {/* Deep space nebula gradients */}
      <div className="space-nebula" />

      {/* Live starfield & golden spice dust */}
      <canvas ref={canvasRef} className="space-canvas" />

      {/* Arrakis — giant sunlit desert planet (Dune) */}
      <div className="planet planet-arrakis">
        <div className="planet-surface" />
        <div className="planet-atmosphere" />
        <div className="planet-ring planet-ring-arrakis" />
      </div>

      {/* Erid / Tau Ceti exoplanet (Project Hail Mary) */}
      <div className="planet planet-erid">
        <div className="planet-surface" />
        <div className="planet-atmosphere" />
        <div className="planet-moon" />
      </div>

      {/* Distant eclipse sun / corona */}
      <div className="planet-sun" />

      {/* Subtle horizon dune silhouette */}
      <div className="dune-ridge" />
    </div>
  );
}
