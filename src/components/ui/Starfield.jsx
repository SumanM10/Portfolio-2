import { useEffect, useRef } from "react";
import "./Starfield.css";

const STAR_COLORS = [
  "rgb(245, 245, 250)", // Soft white (#F5F5FA)
  "rgb(245, 245, 250)",
  "rgb(245, 245, 250)",
  "rgb(155, 140, 255)", // Electric violet (#9B8CFF)
  "rgb(100, 139, 255)", // Royal blue (#648BFF)
  "rgb(120, 223, 255)", // Soft cyan (#78DFFF)
];

/**
 * Generates stars distributed across the viewport with varying depth, size, and color.
 */
function createStars(width, height) {
  const area = width * height;
  const count = Math.max(55, Math.min(130, Math.round(area / 15000)));

  return Array.from({ length: count }, () => {
    const depth = 0.25 + Math.random() * 0.75; // 0.25 (far) -> 1.0 (near)
    const angle = Math.random() * Math.PI * 2;
    const speed = (2.8 + Math.random() * 5.6) * depth;

    return {
      x: Math.random() * width,
      y: Math.random() * height,
      ox: 0,
      oy: 0,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 0.55 + depth * 1.1,
      baseAlpha: 0.18 + depth * 0.52,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.6 + Math.random() * 1.05,
      depth,
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
    };
  });
}

/**
 * Lightweight interactive starfield canvas with cursor parallax, gentle attraction,
 * mobile-safe resize handling, and subtle ambient drift on touch devices.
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
    let resizeTimer = 0;

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      targetNormX: 0,
      targetNormY: 0,
      normX: 0,
      normY: 0,
      active: false,
    };

    const syncCanvasDimensions = (nextWidth, nextHeight, regenerateStars) => {
      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (regenerateStars || stars.length === 0) {
        stars = createStars(width, height);
      }
    };

    const handleResize = () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const nextWidth = window.innerWidth;
        const nextHeight = window.innerHeight;
        const widthChanged = Math.abs(nextWidth - width) > 2;
        const majorHeightChange = Math.abs(nextHeight - height) > 140;

        // Avoid regenerating stars on minor mobile URL-bar height changes
        syncCanvasDimensions(
          nextWidth,
          nextHeight,
          widthChanged || majorHeightChange
        );
      }, 150);
    };

    const drawFrame = (dt, timeSec) => {
      ctx.clearRect(0, 0, width, height);

      const isCoarse = coarsePointerQuery.matches;
      const interactionRadius = 160;
      const maxAttraction = 12;

      pointer.normX += (pointer.targetNormX - pointer.normX) * Math.min(1, dt * 4);
      pointer.normY += (pointer.targetNormY - pointer.normY) * Math.min(1, dt * 4);

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];

        star.x += star.vx * dt;
        star.y += star.vy * dt;

        if (star.x < -12) star.x = width + 12;
        else if (star.x > width + 12) star.x = -12;
        if (star.y < -12) star.y = height + 12;
        else if (star.y > height + 12) star.y = -12;

        const parallaxX = isCoarse ? 0 : pointer.normX * star.depth * 14;
        const parallaxY = isCoarse ? 0 : pointer.normY * star.depth * 10;

        let targetOx = 0;
        let targetOy = 0;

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

        ctx.fillStyle = star.color;

        if (star.radius > 1.35) {
          ctx.globalAlpha = alpha * 0.14;
          ctx.beginPath();
          ctx.arc(drawX, drawY, star.radius * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    syncCanvasDimensions(width, height, true);

    if (reducedMotionQuery.matches) {
      drawFrame(0, 0);
      window.addEventListener("resize", handleResize);
      return () => {
        if (resizeTimer) window.clearTimeout(resizeTimer);
        window.removeEventListener("resize", handleResize);
      };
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

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}
