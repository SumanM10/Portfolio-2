import { useEffect, useRef } from "react";
import "./Starfield.css";

const STAR_TINTS = [
  "245, 245, 250", // Soft white (#F5F5FA)
  "245, 245, 250",
  "245, 245, 250",
  "155, 140, 255", // Electric violet (#9B8CFF)
  "100, 139, 255", // Royal blue (#648BFF)
  "120, 223, 255", // Soft cyan (#78DFFF)
];

/**
 * Generates stars distributed across the viewport with varying depth, size, and tint.
 */
function createStars(width, height) {
  const area = width * height;
  const count = Math.max(55, Math.min(135, Math.round(area / 14500)));

  return Array.from({ length: count }, () => {
    const depth = 0.25 + Math.random() * 0.75; // 0.25 (far) -> 1.0 (near)
    const angle = Math.random() * Math.PI * 2;
    const speed = (3 + Math.random() * 6) * depth;

    return {
      x: Math.random() * width,
      y: Math.random() * height,
      ox: 0, // Cursor attraction offset X
      oy: 0, // Cursor attraction offset Y
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 0.55 + depth * 1.1,
      baseAlpha: 0.18 + depth * 0.52,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.6 + Math.random() * 1.1,
      depth,
      tint: STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)],
    };
  });
}

/**
 * Lightweight interactive starfield canvas with cursor parallax, gentle attraction,
 * and subtle ambient drift on touch/mobile devices.
 */
export function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = [];

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      targetNormX: 0,
      targetNormY: 0,
      normX: 0,
      normY: 0,
      active: false,
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = createStars(width, height);
    };

    const drawFrame = (dt, timeSec) => {
      ctx.clearRect(0, 0, width, height);

      const isCoarse = coarsePointerQuery.matches;
      const interactionRadius = 175;
      const maxAttraction = 16;

      // Smoothly ease normalized parallax coordinates
      pointer.normX += (pointer.targetNormX - pointer.normX) * Math.min(1, dt * 4);
      pointer.normY += (pointer.targetNormY - pointer.normY) * Math.min(1, dt * 4);

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];

        // Slow continuous ambient drift
        star.x += star.vx * dt;
        star.y += star.vy * dt;

        // Seamless edge wrapping with small margin
        if (star.x < -12) star.x = width + 12;
        else if (star.x > width + 12) star.x = -12;
        if (star.y < -12) star.y = height + 12;
        else if (star.y > height + 12) star.y = -12;

        // Subtle cursor parallax shift
        const parallaxX = isCoarse ? 0 : pointer.normX * star.depth * 18;
        const parallaxY = isCoarse ? 0 : pointer.normY * star.depth * 14;

        let targetOx = 0;
        let targetOy = 0;

        // Gentle cursor attraction within interaction radius
        if (!isCoarse && pointer.active) {
          const baseX = star.x + parallaxX;
          const baseY = star.y + parallaxY;
          const dx = pointer.x - baseX;
          const dy = pointer.y - baseY;
          const dist = Math.hypot(dx, dy);

          if (dist > 1 && dist < interactionRadius) {
            const strength = Math.pow(1 - dist / interactionRadius, 1.8);
            const pull = maxAttraction * strength * star.depth;
            targetOx = (dx / dist) * pull;
            targetOy = (dy / dist) * pull;
          }
        }

        const ease = Math.min(1, dt * 5.5);
        star.ox += (targetOx - star.ox) * ease;
        star.oy += (targetOy - star.oy) * ease;

        const drawX = star.x + parallaxX + star.ox;
        const drawY = star.y + parallaxY + star.oy;

        const twinkle =
          0.78 + 0.22 * Math.sin(timeSec * star.twinkleSpeed + star.twinklePhase);
        const alpha = Math.min(0.88, star.baseAlpha * twinkle);

        // Soft micro-halo only on brighter foreground stars
        if (star.radius > 1.35) {
          ctx.beginPath();
          ctx.arc(drawX, drawY, star.radius * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${star.tint}, ${(alpha * 0.14).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${star.tint}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    resize();

    if (reducedMotionQuery.matches) {
      drawFrame(0, 0);
      window.addEventListener("resize", resize);
      return () => window.removeEventListener("resize", resize);
    }

    const onPointerMove = (event) => {
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.targetNormX = (event.clientX / Math.max(width, 1) - 0.5) * 2;
      pointer.targetNormY = (event.clientY / Math.max(height, 1) - 0.5) * 2;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.targetNormX = 0;
      pointer.targetNormY = 0;
    };

    let rafId = 0;
    let lastTime = performance.now();

    const loop = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!document.hidden) {
        drawFrame(dt, now / 1000);
      }

      rafId = window.requestAnimationFrame(loop);
    };

    const onVisibilityChange = () => {
      if (!document.hidden) {
        lastTime = performance.now();
      }
    };

    rafId = window.requestAnimationFrame(loop);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
