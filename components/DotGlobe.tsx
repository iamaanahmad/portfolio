"use client";

import React, { useEffect, useRef } from "react";
import { isLand } from "@/lib/globe-land";

const PALETTE = ["#ec4899", "#f59e0b", "#10b981", "#6366f1", "#06b6d4", "#f97316", "#8b5cf6"];
const DELHI = { lat: 28.61, lon: 77.21 };
const TILT = (18 * Math.PI) / 180;
const COLS = 44; // dots across the globe diameter

/**
 * Dot-matrix globe drawn on a square grid. Land dots are large, ocean dots are tiny.
 * The cursor lights up nearby dots with colour and leaves a short fading trail.
 * Drag to spin it. Respects prefers-reduced-motion (static globe, still reacts to the pointer).
 */
export default function DotGlobe({ className = "" }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let size = 0;
    let dpr = 1;
    let heat: Float32Array = new Float32Array(0);
    let yaw = ((-DELHI.lon + 20) * Math.PI) / 180; // start roughly facing South Asia
    let velocity = reduceMotion ? 0 : 0.0035;
    let dragging = false;
    let lastX = 0;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      size = Math.max(200, Math.floor(rect.width));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      heat = new Float32Array(COLS * COLS);
      draw(performance.now());
    };

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const step = size / COLS;
      const R = size / 2 - step * 0.5;
      const c = size / 2;
      const cosT = Math.cos(TILT);
      const sinT = Math.sin(TILT);
      const influence = step * 5;
      const t = now / 1000;

      // Sphere body and outline so the globe edge stays visible on any background.
      ctx.globalAlpha = 1;
      ctx.fillStyle = "rgba(15, 23, 42, 0.05)";
      ctx.beginPath();
      ctx.arc(c, c, R + step * 0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(15, 23, 42, 0.45)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      for (let gy = 0; gy < COLS; gy++) {
        for (let gx = 0; gx < COLS; gx++) {
          const px = (gx + 0.5) * step;
          const py = (gy + 0.5) * step;
          const nx = (px - c) / R;
          const ny = (py - c) / R;
          const d2 = nx * nx + ny * ny;
          if (d2 > 1) continue;
          const z = Math.sqrt(1 - d2);

          // Inverse orthographic projection with a fixed tilt.
          const y0 = -ny;
          const y1 = y0 * cosT + z * sinT;
          const z1 = z * cosT - y0 * sinT;
          const lat = (Math.asin(Math.max(-1, Math.min(1, y1))) * 180) / Math.PI;
          const lon = ((Math.atan2(nx, z1) - yaw) * 180) / Math.PI;
          const land = isLand(lat, lon);

          const idx = gy * COLS + gx;
          let k = 0;
          if (pointer.active) {
            const dm = Math.hypot(px - pointer.x, py - pointer.y);
            if (dm < influence) k = Math.pow(1 - dm / influence, 1.5);
          }
          heat[idx] = Math.max(heat[idx] * 0.94, k);
          const h = heat[idx];

          const limb = Math.pow(z, 0.6); // dots shrink toward the edge
          let r = (land ? step * 0.36 : step * 0.09) * limb;
          r += h * step * 0.22;

          let color: string;
          let alpha: number;
          if (h > 0.08) {
            color = PALETTE[(gx * 7 + gy * 13 + Math.floor(t * 2)) % PALETTE.length];
            alpha = Math.min(1, 0.55 + h);
          } else if (land) {
            color = "#0f172a";
            alpha = 0.35 + 0.55 * limb;
          } else {
            color = "#334155";
            alpha = 0.4 + 0.3 * limb;
          }

          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(0.5, r), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // New Delhi marker (only when it faces the viewer).
      const la = (DELHI.lat * Math.PI) / 180;
      const lo = (DELHI.lon * Math.PI) / 180 + yaw;
      const wx = Math.cos(la) * Math.sin(lo);
      const wy = Math.sin(la);
      const wz = Math.cos(la) * Math.cos(lo);
      const vy = wy * cosT - wz * sinT;
      const vz = wz * cosT + wy * sinT;
      if (vz > 0.15) {
        const mx = c + wx * R;
        const my = c - vy * R;
        const pulse = reduceMotion ? 0.5 : (Math.sin(t * 2.4) + 1) / 2;
        ctx.strokeStyle = "#0891b2";
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.9 - pulse * 0.5;
        ctx.beginPath();
        ctx.arc(mx, my, step * (0.7 + pulse * 0.9), 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.fillStyle = "#0891b2";
        ctx.beginPath();
        ctx.arc(mx, my, step * 0.32, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `600 ${Math.max(10, step * 0.62)}px ui-monospace, monospace`;
        ctx.fillStyle = "#0f172a";
        const label = "New Delhi";
        const lw = ctx.measureText(label).width;
        const onRight = mx + step * 1.1 + lw < size - 4;
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#f8fafc";
        ctx.lineJoin = "round";
        ctx.strokeText(label, onRight ? mx + step * 1.1 : mx - step * 1.1 - lw, my + step * 0.25);
        ctx.fillText(label, onRight ? mx + step * 1.1 : mx - step * 1.1 - lw, my + step * 0.25);
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(48, now - last);
      last = now;
      if (!dragging) {
        const target = reduceMotion ? 0 : 0.0035;
        velocity += (target - velocity) * 0.04;
      }
      yaw += velocity * (dt / 16);
      draw(now);
      if (visible) raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduceMotion) return;
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };

    const toLocal = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const onMove = (e: PointerEvent) => {
      toLocal(e);
      pointer.active = true;
      if (dragging) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        yaw += dx * 0.008;
        velocity = dx * 0.0008;
      }
      if (reduceMotion) draw(performance.now());
    };
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const onUp = (e: PointerEvent) => {
      dragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      canvas.style.cursor = "grab";
    };
    const onLeave = () => {
      pointer.active = false;
      if (reduceMotion) draw(performance.now());
    };

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else cancelAnimationFrame(raf);
    });
    io.observe(wrap);

    resize();
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`relative aspect-square w-full ${className}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive dot-matrix globe centered on New Delhi, India. Move the cursor to light up dots, drag to rotate."
        className="block touch-pan-y select-none"
        style={{ cursor: "grab" }}
      />
    </div>
  );
}
