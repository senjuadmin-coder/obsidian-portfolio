import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ProjectVisualKind } from '../data/projects';

interface ProjectVisualCanvasProps {
  kind: ProjectVisualKind;
  previewImage?: string;
  title: string;
  interactive?: boolean;
  className?: string;
}

export function ProjectVisualCanvas({
  kind,
  previewImage,
  title,
  interactive = true,
  className = '',
}: ProjectVisualCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const prefersReducedMotion = useReducedMotion();
  const [imageFailed, setImageFailed] = useState(false);

  const shouldShowImage = Boolean(previewImage) && !imageFailed;

  useEffect(() => {
    if (shouldShowImage) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) draw(time);
    });
    ro.observe(canvas);

    const drawResQMesh = (t: number) => {
      ctx.fillStyle = '#0B0C0E';
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural coordinate grid
      ctx.strokeStyle = 'rgba(35, 39, 48, 0.5)';
      ctx.lineWidth = 1;
      const step = 40;
      ctx.beginPath();
      for (let x = step; x < width; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = step; y < height; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      const nodes = [
        { x: 0.18, y: 0.34, primary: true, id: 'N-01' },
        { x: 0.36, y: 0.22, primary: false, id: 'N-02' },
        { x: 0.42, y: 0.62, primary: false, id: 'N-03' },
        { x: 0.58, y: 0.42, primary: true, id: 'N-04' },
        { x: 0.74, y: 0.24, primary: false, id: 'N-05' },
        { x: 0.78, y: 0.68, primary: false, id: 'N-06' },
        { x: 0.24, y: 0.76, primary: false, id: 'N-07' },
      ];

      const px = pointerRef.current.x * width;
      const py = pointerRef.current.y * height;

      const resolved = nodes.map((n, idx) => {
        const driftX = prefersReducedMotion ? 0 : Math.sin(t * 0.7 + idx * 1.4) * 6;
        const driftY = prefersReducedMotion ? 0 : Math.cos(t * 0.6 + idx * 1.1) * 6;
        return {
          ...n,
          cx: n.x * width + driftX,
          cy: n.y * height + driftY,
        };
      });

      const edges: [number, number][] = [
        [0, 1],
        [0, 2],
        [0, 6],
        [1, 3],
        [2, 3],
        [2, 6],
        [3, 4],
        [3, 5],
        [4, 5],
      ];

      // Draw peer relay links & travelling hop pulses
      edges.forEach(([a, b], idx) => {
        const na = resolved[a];
        const nb = resolved[b];

        const midX = (na.cx + nb.cx) / 2;
        const midY = (na.cy + nb.cy) / 2;
        const nearPointer =
          pointerRef.current.active && Math.hypot(px - midX, py - midY) < 120;

        ctx.beginPath();
        ctx.moveTo(na.cx, na.cy);
        ctx.lineTo(nb.cx, nb.cy);
        ctx.strokeStyle = nearPointer
          ? 'rgba(212, 255, 50, 0.75)'
          : 'rgba(142, 146, 158, 0.35)';
        ctx.lineWidth = nearPointer ? 1.5 : 1;
        ctx.stroke();

        // Store-and-forward packet indicator along link
        const progress = ((t * 0.38 + idx * 0.21) % 1 + 1) % 1;
        const tx = na.cx + (nb.cx - na.cx) * progress;
        const ty = na.cy + (nb.cy - na.cy) * progress;
        ctx.fillStyle = idx % 3 === 0 || nearPointer ? '#D4FF32' : '#E1E2E8';
        ctx.fillRect(tx - 2, ty - 2, 4, 4);
      });

      // Draw mesh nodes & propagation rings
      resolved.forEach((node, idx) => {
        const distPointer = pointerRef.current.active
          ? Math.hypot(px - node.cx, py - node.cy)
          : 999;
        const isHovered = distPointer < 70;

        if (node.primary || isHovered) {
          const ringPhase = ((t * 0.45 + idx * 0.3) % 1 + 1) % 1;
          const radius = 14 + ringPhase * 34;
          ctx.beginPath();
          ctx.arc(node.cx, node.cy, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(212, 255, 50, ${(1 - ringPhase) * 0.35})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.fillStyle = '#111318';
        ctx.strokeStyle = node.primary || isHovered ? '#D4FF32' : '#E1E2E8';
        ctx.lineWidth = 1.5;
        ctx.fillRect(node.cx - 6, node.cy - 6, 12, 12);
        ctx.strokeRect(node.cx - 6, node.cy - 6, 12, 12);

        if (node.primary || isHovered) {
          ctx.fillStyle = '#D4FF32';
          ctx.fillRect(node.cx - 2, node.cy - 2, 4, 4);
        }

        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillStyle = node.primary || isHovered ? '#D4FF32' : '#8E929E';
        ctx.fillText(node.id, node.cx + 11, node.cy + 3);
      });
    };

    const drawSteganography = (t: number) => {
      ctx.fillStyle = '#0B0C0E';
      ctx.fillRect(0, 0, width, height);

      const cols = Math.max(12, Math.floor(width / 26));
      const rows = Math.max(8, Math.floor(height / 26));
      const cellW = width / cols;
      const cellH = height / rows;

      const px = pointerRef.current.x * width;
      const py = pointerRef.current.y * height;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * cellW;
          const y = r * cellH;
          const cx = x + cellW / 2;
          const cy = y + cellH / 2;

          // Deterministic pseudo-carrier intensity
          const carrier =
            0.5 +
            0.5 *
              Math.sin(c * 0.45 + r * 0.3) *
              Math.cos(r * 0.5 - c * 0.2);

          // Embedded bit-plane band in center-ish diagonal
          const isPayloadBand =
            Math.abs(r - rows * 0.48) < 2.4 && c >= 2 && c <= cols - 3;

          const dist = pointerRef.current.active
            ? Math.hypot(px - cx, py - cy)
            : 999;
          const reveal = dist < 95 ? 1 - dist / 95 : 0;

          const gray = Math.floor(18 + carrier * 28);
          ctx.fillStyle = `rgb(${gray}, ${gray + 2}, ${gray + 6})`;
          ctx.fillRect(x + 1, y + 1, cellW - 2, cellH - 2);

          ctx.strokeStyle = 'rgba(35, 39, 48, 0.75)';
          ctx.lineWidth = 1;
          ctx.strokeRect(x + 0.5, y + 0.5, cellW - 1, cellH - 1);

          // Reveal bit values near pointer or along active sweep
          const sweepX = ((t * 0.22) % 1) * width;
          const sweepHit = Math.abs(cx - sweepX) < cellW * 1.4;

          if ((isPayloadBand && (reveal > 0.1 || sweepHit)) || reveal > 0.35) {
            const bit = (r * 7 + c * 13) % 2;
            const alpha = Math.max(reveal, sweepHit ? 0.75 : 0.3);
            ctx.fillStyle =
              bit === 1
                ? `rgba(212, 255, 50, ${alpha})`
                : `rgba(245, 245, 247, ${alpha * 0.65})`;
            ctx.font = '500 10px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(bit), cx, cy);
          }
        }
      }

      // Carrier vs Bit-Plane split indicator bar
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = 'rgba(17, 19, 24, 0.88)';
      ctx.fillRect(14, height - 34, 212, 22);
      ctx.strokeStyle = '#232730';
      ctx.strokeRect(14.5, height - 33.5, 211, 21);
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.fillStyle = '#D4FF32';
      ctx.fillText('LSB BIT-PLANE // CHANNEL INSPECT', 22, height - 19);
    };

    const drawThrives = (t: number) => {
      ctx.fillStyle = '#0B0C0E';
      ctx.fillRect(0, 0, width, height);

      const pad = 16;
      const gap = 10;
      const innerW = width - pad * 2;
      const innerH = height - pad * 2;

      const px = pointerRef.current.active ? (pointerRef.current.x - 0.5) * 10 : 0;
      const py = pointerRef.current.active ? (pointerRef.current.y - 0.5) * 10 : 0;

      // Asymmetrical manga panel layout frames
      const panels = [
        {
          x: pad,
          y: pad,
          w: innerW * 0.58 - gap / 2,
          h: innerH * 0.62 - gap / 2,
          tone: 'halftone',
          accent: true,
        },
        {
          x: pad + innerW * 0.58 + gap / 2,
          y: pad,
          w: innerW * 0.42 - gap / 2,
          h: innerH * 0.36 - gap / 2,
          tone: 'slash',
          accent: false,
        },
        {
          x: pad + innerW * 0.58 + gap / 2,
          y: pad + innerH * 0.36 + gap / 2,
          w: innerW * 0.42 - gap / 2,
          h: innerH * 0.64 - gap / 2,
          tone: 'focus',
          accent: false,
        },
        {
          x: pad,
          y: pad + innerH * 0.62 + gap / 2,
          w: innerW * 0.58 - gap / 2,
          h: innerH * 0.38 - gap / 2,
          tone: 'lines',
          accent: false,
        },
      ];

      panels.forEach((p, idx) => {
        const ox = p.x + px * (idx % 2 === 0 ? 0.5 : -0.4);
        const oy = p.y + py * (idx < 2 ? 0.4 : -0.5);

        ctx.save();
        ctx.beginPath();
        ctx.rect(ox, oy, p.w, p.h);
        ctx.clip();

        ctx.fillStyle = idx === 0 ? '#111318' : '#15171C';
        ctx.fillRect(ox, oy, p.w, p.h);

        if (p.tone === 'halftone') {
          // Screentone dot matrix
          const dotSpacing = 12;
          for (let dy = 6; dy < p.h; dy += dotSpacing) {
            const ratio = dy / p.h;
            const radius = Math.max(0.8, (1 - ratio) * 3.2);
            for (let dx = 6; dx < p.w; dx += dotSpacing) {
              ctx.beginPath();
              ctx.arc(ox + dx, oy + dy, radius, 0, Math.PI * 2);
              ctx.fillStyle =
                ratio < 0.24 && (dx + dy) % 3 === 0
                  ? 'rgba(212, 255, 50, 0.5)'
                  : 'rgba(225, 226, 232, 0.16)';
              ctx.fill();
            }
          }

          // Dramatic diagonal horizon cut
          ctx.beginPath();
          ctx.moveTo(ox, oy + p.h * 0.72);
          ctx.lineTo(ox + p.w, oy + p.h * 0.42);
          ctx.strokeStyle = '#D4FF32';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else if (p.tone === 'slash') {
          // Kinetic action lines
          const lineCount = 14;
          for (let i = 0; i < lineCount; i++) {
            const offset = ((t * 18 + i * 22) % (p.w + p.h)) - p.h;
            ctx.beginPath();
            ctx.moveTo(ox + offset, oy + p.h);
            ctx.lineTo(ox + offset + p.h * 0.75, oy);
            ctx.strokeStyle = 'rgba(225, 226, 232, 0.16)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        } else if (p.tone === 'focus') {
          // Radial focus lines toward center
          const cx = ox + p.w * 0.5;
          const cy = oy + p.h * 0.5;
          const rays = 24;
          for (let i = 0; i < rays; i++) {
            const angle = (i / rays) * Math.PI * 2 + (prefersReducedMotion ? 0 : t * 0.08);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(angle) * 18, cy + Math.sin(angle) * 18);
            ctx.lineTo(cx + Math.cos(angle) * p.w, cy + Math.sin(angle) * p.h);
            ctx.strokeStyle =
              i % 6 === 0 ? 'rgba(212, 255, 50, 0.35)' : 'rgba(142, 146, 158, 0.2)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
          ctx.strokeStyle = '#F5F5F7';
          ctx.strokeRect(cx - 16, cy - 16, 32, 32);
        } else {
          // Horizontal editorial cadence bars
          for (let y = 14; y < p.h - 10; y += 10) {
            ctx.beginPath();
            ctx.moveTo(ox + 12, oy + y);
            ctx.lineTo(ox + p.w - 12, oy + y);
            ctx.strokeStyle = 'rgba(142, 146, 158, 0.18)';
            ctx.stroke();
          }
        }

        ctx.restore();

        // Sharp manga panel ink border
        ctx.strokeStyle = p.accent ? '#D4FF32' : '#232730';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(ox + 0.5, oy + 0.5, p.w - 1, p.h - 1);

        // Panel sequence index
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillStyle = p.accent ? '#D4FF32' : '#8E929E';
        ctx.fillText(`P.0${idx + 1}`, ox + 8, oy + 16);
      });
    };

    const draw = (t: number) => {
      if (kind === 'resqmesh') drawResQMesh(t);
      else if (kind === 'steganography') drawSteganography(t);
      else drawThrives(t);
    };

    const handleMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
        active: true,
      };
      if (prefersReducedMotion) draw(time);
    };

    const handleLeave = () => {
      pointerRef.current.active = false;
      if (prefersReducedMotion) draw(time);
    };

    canvas.addEventListener('pointermove', handleMove, { passive: true });
    canvas.addEventListener('pointerleave', handleLeave);

    if (prefersReducedMotion) {
      draw(0.5);
    } else {
      let last = performance.now();
      const loop = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        time += dt;
        draw(time);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointermove', handleMove);
      canvas.removeEventListener('pointerleave', handleLeave);
    };
  }, [kind, interactive, prefersReducedMotion, shouldShowImage]);

  if (shouldShowImage && previewImage) {
    return (
      <img
        src={previewImage}
        alt={`${title} visual preview`}
        referrerPolicy="no-referrer"
        onError={() => setImageFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-label={`${title} procedural visual preview`}
      className={`block h-full w-full ${className}`}
    />
  );
}
