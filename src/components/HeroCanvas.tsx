import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

export type HeroFieldMode = 'wavefield' | 'lattice';

interface HeroCanvasProps {
  mode: HeroFieldMode;
  paused: boolean;
  onPointerCoords?: (coords: { x: number; y: number } | null) => void;
}

export function HeroCanvas({ mode, paused, onPointerCoords }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion || paused) {
        drawFrame(time);
      }
    });
    resizeObserver.observe(canvas);

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      // Base architectural grid lines
      const cols = width >= 900 ? 18 : 10;
      const rows = width >= 900 ? 10 : 8;
      const cellW = width / cols;
      const cellH = height / rows;

      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(35, 39, 48, 0.55)';
      ctx.beginPath();
      for (let c = 1; c < cols; c++) {
        const x = Math.round(c * cellW) + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 1; r < rows; r++) {
        const y = Math.round(r * cellH) + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      const px = pointerRef.current.x * width;
      const py = pointerRef.current.y * height;
      const pointerActive = pointerRef.current.active;

      if (mode === 'wavefield') {
        // Computational horizontal vector scanlines modulated by wave & pointer proximity
        const lineCount = 18;
        const stepX = Math.max(16, Math.floor(width / 44));

        for (let i = 0; i < lineCount; i++) {
          const baseY = ((i + 0.5) / lineCount) * height;
          ctx.beginPath();
          let maxInfluence = 0;

          for (let x = 0; x <= width; x += stepX) {
            const normX = x / width;
            const wave =
              Math.sin(normX * 5.2 + t * 0.9 + i * 0.42) * 10 +
              Math.cos(normX * 2.4 - t * 0.5 + i * 0.25) * 6;

            let pointerLift = 0;
            if (pointerActive) {
              const dx = x - px;
              const dy = baseY - py;
              const dist = Math.hypot(dx, dy);
              const radius = 180;
              if (dist < radius) {
                const force = 1 - dist / radius;
                maxInfluence = Math.max(maxInfluence, force);
                pointerLift = Math.sin(force * Math.PI) * (dy >= 0 ? 18 : -18);
              }
            }

            const y = baseY + wave + pointerLift;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }

          if (maxInfluence > 0.25) {
            ctx.strokeStyle = `rgba(212, 255, 50, ${0.18 + maxInfluence * 0.48})`;
          } else {
            ctx.strokeStyle =
              i % 4 === 0 ? 'rgba(225, 226, 232, 0.16)' : 'rgba(142, 146, 158, 0.12)';
          }
          ctx.stroke();
        }
      } else {
        // Lattice mode: kinetic directional vectors reacting to pointer & phase
        const spacing = width >= 900 ? 36 : 32;
        const colsCount = Math.floor(width / spacing);
        const rowsCount = Math.floor(height / spacing);
        const offsetX = (width - colsCount * spacing) / 2;
        const offsetY = (height - rowsCount * spacing) / 2;

        for (let r = 0; r <= rowsCount; r++) {
          for (let c = 0; c <= colsCount; c++) {
            const gx = offsetX + c * spacing;
            const gy = offsetY + r * spacing;

            let angle = Math.sin(c * 0.35 + t * 0.8) * Math.cos(r * 0.35 - t * 0.6) * Math.PI;
            let energy = 0;

            if (pointerActive) {
              const dx = px - gx;
              const dy = py - gy;
              const dist = Math.hypot(dx, dy);
              if (dist < 190) {
                energy = 1 - dist / 190;
                angle = Math.atan2(dy, dx);
              }
            }

            const len = 6 + energy * 10;
            const ex = gx + Math.cos(angle) * len;
            const ey = gy + Math.sin(angle) * len;

            ctx.beginPath();
            ctx.moveTo(gx, gy);
            ctx.lineTo(ex, ey);
            ctx.strokeStyle =
              energy > 0.15
                ? `rgba(212, 255, 50, ${0.25 + energy * 0.75})`
                : 'rgba(142, 146, 158, 0.26)';
            ctx.lineWidth = energy > 0.3 ? 1.5 : 1;
            ctx.stroke();

            if (energy > 0.45) {
              ctx.fillStyle = '#D4FF32';
              ctx.fillRect(gx - 1, gy - 1, 2, 2);
            }
          }
        }
      }

      // Pointer crosshair reticle inside canvas
      if (pointerActive) {
        ctx.strokeStyle = 'rgba(212, 255, 50, 0.32)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px - 10, py);
        ctx.lineTo(px + 10, py);
        ctx.moveTo(px, py - 10);
        ctx.lineTo(px, py + 10);
        ctx.stroke();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const normX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const normY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      pointerRef.current = { x: normX, y: normY, active: true };
      onPointerCoords?.({
        x: Math.round(normX * 1000),
        y: Math.round(normY * 1000),
      });
      if (prefersReducedMotion || paused) {
        drawFrame(time);
      }
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
      onPointerCoords?.(null);
      if (prefersReducedMotion || paused) {
        drawFrame(time);
      }
    };

    canvas.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerleave', handlePointerLeave);

    if (prefersReducedMotion || paused) {
      drawFrame(0.4);
    } else {
      let lastTimestamp = performance.now();
      const render = (now: number) => {
        const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
        lastTimestamp = now;
        time += dt;
        drawFrame(time);
        animationFrameId = window.requestAnimationFrame(render);
      };
      animationFrameId = window.requestAnimationFrame(render);
    }

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [mode, paused, prefersReducedMotion, onPointerCoords]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive computational vector canvas"
      className="h-full w-full block touch-pan-y"
    />
  );
}
