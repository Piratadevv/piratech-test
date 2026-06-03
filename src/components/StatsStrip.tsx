import { useEffect, useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';

const STATS = [
  { value: 10000, suffix: '+', label1: 'Components', label2: 'In Stock' },
  { value: 50000, suffix: '+', label1: 'Makers', label2: 'Served' },
  { value: 3, suffix: '-Day', label1: 'Delivery', label2: 'Guaranteed' },
  { value: 99.2, suffix: '%', label1: 'In Stock', label2: 'Accuracy', decimal: true },
  { value: 12, suffix: '+', label1: 'Years', label2: 'Supplying Makers' },
];

function StatCounter({ value, suffix, label1, label2, decimal, delay }: {
  value: number; suffix: string; label1: string; label2: string; decimal?: boolean; delay: number;
}) {
  const { ref, inView } = useReveal();
  const [display, setDisplay] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(eased * value);
      if (progress < 1) rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [inView, value]);

  const formatted = decimal
    ? display.toFixed(1)
    : Math.floor(display).toLocaleString();

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center text-center transition-all duration-700 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="font-mono font-light leading-none mb-3"
        style={{ fontSize: 'clamp(36px, 5vw, 56px)', color: 'var(--color-white)' }}
      >
        {formatted}{suffix}
      </div>
      <div className="font-mono text-[11px] tracking-[0.12em] uppercase space-y-0.5" style={{ color: 'var(--color-zinc)' }}>
        <div>{label1}</div>
        <div className="opacity-60">{label2}</div>
      </div>
    </div>
  );
}

export default function StatsStrip() {
  const { ref, inView } = useReveal();

  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ background: '#000000', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}
    >
      {/* Watermark */}
      <span className="section-number" style={{ opacity: 0.015 }}>07</span>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        <p
          className={`font-mono text-[11px] tracking-[0.2em] uppercase text-center mb-16 transition-all duration-600 ${
            inView ? 'opacity-60' : 'opacity-0'
          }`}
          style={{ color: 'var(--color-zinc)' }}
        >
          By the Numbers
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 md:gap-6 lg:gap-0 lg:divide-x divide-white/5">
          {STATS.map((s, i) => (
            <StatCounter key={s.label1} {...s} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}
