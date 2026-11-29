import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import { useCursor } from '../context/CursorContext';

export function CustomCursor() {
  const { cursor } = useCursor();
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  // Track whether we have set an initial real position to prevent fly-in
  const hasInitialPos = useRef(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const springConfig = { damping: 28, stiffness: 420, mass: 0.35 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => {
      const canUseCustomCursor = pointerQuery.matches && !prefersReducedMotion;
      setEnabled(canUseCustomCursor);
      if (canUseCustomCursor) {
        document.body.classList.add('obsidian-cursor-active');
      } else {
        document.body.classList.remove('obsidian-cursor-active');
      }
    };

    updateEnabled();
    pointerQuery.addEventListener('change', updateEnabled);

    return () => {
      pointerQuery.removeEventListener('change', updateEnabled);
      document.body.classList.remove('obsidian-cursor-active');
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      if (!hasInitialPos.current) {
        // Snap ring to real position instantly on first move to avoid fly-in
        ringX.jump(e.clientX);
        ringY.jump(e.clientY);
        hasInitialPos.current = true;
      }
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
    // Stable deps: enabled, mouseX, mouseY, ringX, ringY never change identity.
    // visible intentionally NOT in deps — prevents listener re-registration on every move.
  }, [enabled, mouseX, mouseY, ringX, ringY]);

  // Reset hasInitialPos when cursor is disabled (e.g., input changes)
  useEffect(() => {
    if (!enabled) {
      hasInitialPos.current = false;
    }
  }, [enabled]);

  if (!enabled || !visible) return null;

  const isInspectMode = cursor.mode !== 'default' && cursor.label.length > 0;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Inner 4px Cyber-Citron square node */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isInspectMode ? 0 : 1,
          scale: isInspectMode ? 0.4 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="fixed top-0 left-0 h-1 w-1 bg-[#D4FF32]"
      />

      {/* Outer 32px hairline ring expanding to inspect capsule */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isInspectMode ? 68 : 32,
          height: isInspectMode ? 26 : 32,
          borderRadius: isInspectMode ? 0 : 9999,
          borderColor: isInspectMode ? '#D4FF32' : 'rgba(245, 245, 247, 0.3)',
          backgroundColor: isInspectMode ? 'rgba(11, 12, 14, 0.92)' : 'rgba(11, 12, 14, 0)',
        }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 flex items-center justify-center border"
      >
        {isInspectMode && (
          <span className="font-mono-tech text-[10px] font-medium tracking-[0.08em] text-[#D4FF32] whitespace-nowrap">
            {cursor.label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
