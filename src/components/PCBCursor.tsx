import { useEffect, useRef } from 'react';

interface Dot {
  x: number;
  y: number;
  birth: number;
  pulsing: boolean;
}

const DOT_SPACING = 12;
const FADE_DURATION = 800;
const MAX_DOTS = 200;

export default function PCBCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const rafRef = useRef<number>(0);
  const hoveredCardRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = document.documentElement.scrollHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY + window.scrollY;
      const last = lastPosRef.current;

      if (!last) {
        lastPosRef.current = { x, y };
        return;
      }

      const dx = x - last.x;
      const dy = y - last.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist >= DOT_SPACING) {
        const steps = Math.floor(dist / DOT_SPACING);
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          dotsRef.current.push({
            x: last.x + dx * t,
            y: last.y + dy * t,
            birth: performance.now(),
            pulsing: hoveredCardRef.current,
          });
        }
        if (dotsRef.current.length > MAX_DOTS) {
          dotsRef.current = dotsRef.current.slice(-MAX_DOTS);
        }
        lastPosRef.current = { x, y };
      }
    };

    const onEnterCard = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-card]')) {
        hoveredCardRef.current = true;
      }
    };
    const onLeaveCard = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('[data-card]')) {
        hoveredCardRef.current = false;
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseenter', onEnterCard, true);
    document.addEventListener('mouseleave', onLeaveCard, true);

    const draw = (now: number) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) { rafRef.current = requestAnimationFrame(draw); return; }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      dotsRef.current = dotsRef.current.filter((dot) => now - dot.birth < FADE_DURATION);

      for (const dot of dotsRef.current) {
        const age = now - dot.birth;
        const alpha = Math.max(0, 1 - age / FADE_DURATION);

        if (dot.pulsing) {
          const pulse = 0.5 + 0.5 * Math.sin((now / 300) + dot.x * 0.05);
          ctx.beginPath();
          ctx.arc(dot.x, dot.y - window.scrollY, 3, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(184, 244, 0, ${alpha * pulse * 0.8})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(dot.x, dot.y - window.scrollY, 1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(184, 244, 0, ${alpha * 0.7})`;
          ctx.fill();
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseenter', onEnterCard, true);
      document.removeEventListener('mouseleave', onLeaveCard, true);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-[9999] pointer-events-none hidden md:block"
      aria-hidden="true"
    />
  );
}
