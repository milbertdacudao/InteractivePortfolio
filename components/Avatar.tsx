"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";

const TOTAL_FRAMES = 192;
const DEFAULT_FRAME = 15;
const ASPECT = 0.82; // width / height — vertical oval to fit the full head

type AvatarState = "idle" | "thinking" | "speaking";

interface AvatarProps {
  state?: AvatarState;
  size?: number; // controls the width; height = width / ASPECT
}

export default function Avatar({ state = "idle", size = 160 }: AvatarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const targetFrameRef = useRef(DEFAULT_FRAME);
  const currentFrameRef = useRef(DEFAULT_FRAME);
  const animFrameRef = useRef<number>(0);
  const timeRef = useRef(0);
  const lastDrawnRef = useRef(-1);

  const isSpeaking = state === "speaking";
  const isThinking = state === "thinking";
  const height = Math.round(size / ASPECT);

  // Draw a frame to canvas (center-crop portrait source to wide oval)
  const drawFrame = useCallback((frameIndex: number) => {
    const wanted = Math.round(
      Math.max(0, Math.min(TOTAL_FRAMES - 1, frameIndex))
    );
    // Frames load in the background, so fall back to the nearest one that's ready.
    const ready = (i: number) => {
      const im = imagesRef.current[i];
      return !!im && im.complete && im.naturalWidth > 0;
    };
    let idx = -1;
    for (let d = 0; d < TOTAL_FRAMES && idx < 0; d++) {
      if (wanted - d >= 0 && ready(wanted - d)) idx = wanted - d;
      else if (wanted + d < TOTAL_FRAMES && ready(wanted + d)) idx = wanted + d;
    }
    if (idx < 0 || idx === lastDrawnRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[idx];
    if (!ctx || !img) return;
    lastDrawnRef.current = idx; // only after we know we can draw it, so a not-yet-loaded frame gets retried

    const cw = canvas!.width;
    const ch = canvas!.height;

    // Source is a 300x534 portrait — crop a tall rect to show full head
    const srcW = img.naturalWidth;
    const srcH = Math.round(srcW / ASPECT); // captures hair to chin
    const srcX = 0;
    // Position crop to center on the head (slightly above image center)
    const srcY = Math.round((img.naturalHeight - srcH) * 0.35);

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, srcX, srcY, srcW, srcH, 0, 0, cw, ch);
  }, []);

  // Load the resting frame first, then the rest at low priority so they don't hold up the chat request.
  useEffect(() => {
    const src = (i: number) => `/avatar-frames/frame_${String(i).padStart(4, "0")}.webp`;
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    imagesRef.current = images;

    const first = new Image();
    first.onload = () => {
      drawFrame(DEFAULT_FRAME);
      for (let i = 0; i < TOTAL_FRAMES; i++) {
        if (i === DEFAULT_FRAME) continue;
        const img = new Image();
        img.fetchPriority = "low";
        img.src = src(i);
        images[i] = img;
      }
    };
    first.src = src(DEFAULT_FRAME);
    images[DEFAULT_FRAME] = first;
  }, [drawFrame]);

  // Track mouse position globally
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      // Reverse mapping so avatar looks TOWARD the mouse
      const x = 1 - e.clientX / window.innerWidth;
      targetFrameRef.current = x * (TOTAL_FRAMES - 1);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  // Main animation loop — runs outside React render cycle
  useEffect(() => {
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      let frame = currentFrameRef.current;

      if (state === "idle") {
        // Smooth lerp toward mouse target
        frame += (targetFrameRef.current - frame) * 0.08;
      } else if (state === "speaking") {
        // Auto-cycle through all frames at ~20 fps
        frame = (frame + 20 * dt) % TOTAL_FRAMES;
      } else if (state === "thinking") {
        // Gentle oscillation around a mid range
        timeRef.current += dt;
        const center = TOTAL_FRAMES * 0.35;
        const range = TOTAL_FRAMES * 0.12;
        const target = center + Math.sin(timeRef.current * 1.2) * range;
        frame += (target - frame) * 0.05;
      }

      frame = Math.max(0, Math.min(TOTAL_FRAMES - 1, frame));
      currentFrameRef.current = frame;
      drawFrame(frame);

      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [state, drawFrame]);

  return (
    <motion.div
      animate={{ width: size, height }}
      transition={{ type: "spring", stiffness: 80, damping: 20 }}
      className="relative"
    >
      {/* Ambient glow */}
      <motion.div
        className="absolute inset-[-4px] rounded-full"
        animate={{
          boxShadow: isSpeaking
            ? [
                "0 0 30px rgba(6,182,212,0.15), 0 0 60px rgba(6,182,212,0.08)",
                "0 0 45px rgba(6,182,212,0.28), 0 0 90px rgba(6,182,212,0.14)",
                "0 0 30px rgba(6,182,212,0.15), 0 0 60px rgba(6,182,212,0.08)",
              ]
            : isThinking
              ? [
                  "0 0 20px rgba(6,182,212,0.08), 0 0 40px rgba(6,182,212,0.04)",
                  "0 0 32px rgba(6,182,212,0.16), 0 0 55px rgba(6,182,212,0.07)",
                  "0 0 20px rgba(6,182,212,0.08), 0 0 40px rgba(6,182,212,0.04)",
                ]
              : "0 0 20px rgba(6,182,212,0.1), 0 0 50px rgba(6,182,212,0.05)",
        }}
        transition={{
          duration: isSpeaking ? 1.5 : 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Cyan ring */}
      <motion.div
        className="absolute inset-0 rounded-full border pointer-events-none z-10"
        animate={{
          borderColor: isSpeaking
            ? [
                "rgba(6,182,212,0.3)",
                "rgba(6,182,212,0.6)",
                "rgba(6,182,212,0.3)",
              ]
            : "rgba(6,182,212,0.25)",
        }}
        transition={{
          duration: isSpeaking ? 1.5 : 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Frame canvas — wide oval */}
      <canvas
        ref={canvasRef}
        width={300}
        height={Math.round(300 / ASPECT)}
        className="w-full h-full rounded-full"
        role="img"
        aria-label="Milbert's animated avatar"
      />
    </motion.div>
  );
}
