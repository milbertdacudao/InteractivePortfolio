"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
  hue: number;
  width: number;
}

export default function MouseEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    let mouseX = -300;
    let mouseY = -300;
    let smoothX = -300;
    let smoothY = -300;
    let lastMoveTime = 0;
    let gradientOpacity = 0;
    let hue = 0;
    let rafId: number;
    const ripples: Ripple[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const onResize = () => resize();

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      lastMoveTime = performance.now();
    };

    const onClick = (e: MouseEvent) => {
      const count = 4 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) {
        ripples.push({
          x: e.clientX + (Math.random() - 0.5) * 24,
          y: e.clientY + (Math.random() - 0.5) * 24,
          radius: Math.random() * 8,
          maxRadius: 50 + Math.random() * 90,
          opacity: 0.45 + Math.random() * 0.35,
          hue: (hue + i * (360 / count)) % 360,
          width: 1.2 + Math.random() * 2.2,
        });
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("click", onClick);

    // Adjust intensity based on theme
    const gradientAlpha = isDark ? 1 : 1.6;
    const lightness = isDark ? 65 : 45;

    const tick = (now: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Smooth cursor follow
      smoothX += (mouseX - smoothX) * 0.07;
      smoothY += (mouseY - smoothY) * 0.07;

      // Fade on inactivity (1.8s timeout)
      const idle = now - lastMoveTime;
      const targetOp = idle < 1800 ? 0.75 : 0;
      gradientOpacity += (targetOp - gradientOpacity) * 0.035;

      // Cycle hue
      hue = (hue + 0.35) % 360;

      // --- Rainbow gradient blob ---
      if (gradientOpacity > 0.004) {
        // Primary blob
        const g1 = ctx.createRadialGradient(
          smoothX,
          smoothY,
          0,
          smoothX,
          smoothY,
          240
        );
        g1.addColorStop(
          0,
          `hsla(${hue}, 90%, ${lightness}%, ${0.16 * gradientOpacity * gradientAlpha})`
        );
        g1.addColorStop(
          0.2,
          `hsla(${hue + 45}, 85%, ${lightness - 5}%, ${0.12 * gradientOpacity * gradientAlpha})`
        );
        g1.addColorStop(
          0.45,
          `hsla(${hue + 110}, 78%, ${lightness - 10}%, ${0.07 * gradientOpacity * gradientAlpha})`
        );
        g1.addColorStop(
          0.7,
          `hsla(${hue + 200}, 68%, ${lightness - 15}%, ${0.025 * gradientOpacity * gradientAlpha})`
        );
        g1.addColorStop(1, "transparent");
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, w, h);

        // Secondary offset blob for organic liquid feel
        const offX = smoothX + Math.sin(now * 0.0009) * 35;
        const offY = smoothY + Math.cos(now * 0.0012) * 28;
        const g2 = ctx.createRadialGradient(offX, offY, 0, offX, offY, 170);
        g2.addColorStop(
          0,
          `hsla(${hue + 180}, 88%, ${lightness}%, ${0.1 * gradientOpacity * gradientAlpha})`
        );
        g2.addColorStop(
          0.35,
          `hsla(${hue + 250}, 78%, ${lightness - 5}%, ${0.05 * gradientOpacity * gradientAlpha})`
        );
        g2.addColorStop(1, "transparent");
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, w, h);
      }

      // --- Splash ripples ---
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.2;
        r.opacity *= 0.952;

        if (r.opacity < 0.004 || r.radius > r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        const progress = r.radius / r.maxRadius;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `hsla(${r.hue}, 85%, ${isDark ? 62 : 45}%, ${r.opacity})`;
        ctx.lineWidth = r.width * (1 - progress * 0.8);
        ctx.stroke();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("click", onClick);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[2] pointer-events-none"
      style={{ mixBlendMode: isDark ? "screen" : "normal" }}
      aria-hidden="true"
    />
  );
}
