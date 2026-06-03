import { useReveal } from '../hooks/useReveal';

const PILLARS = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <path d="M8 36 L8 20 L24 10 L40 20 L40 36" stroke="currentColor" strokeWidth="1" strokeLinejoin="round"/>
        <path d="M16 36 L16 28 L24 24 L32 28 L32 36" stroke="currentColor" strokeWidth="1" strokeLinejoin="round"/>
        <circle cx="24" cy="20" r="3" stroke="currentColor" strokeWidth="1"/>
        <path d="M20 44 L28 44" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <path d="M17 14 L12 10 M31 14 L36 10" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round"/>
      </svg>
    ),
    label: 'GENUINE COMPONENTS',
    title: 'Genuine Components',
    body: 'No grey-market parts. Every board, sensor, and module is sourced from verified manufacturers. Your project deserves the real thing — not a counterfeit that burns out on day one.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <rect x="6" y="8" width="36" height="28" rx="1" stroke="currentColor" strokeWidth="1"/>
        <line x1="14" y1="17" x2="34" y2="17" stroke="currentColor" strokeWidth="0.8"/>
        <line x1="14" y1="22" x2="34" y2="22" stroke="currentColor" strokeWidth="0.8"/>
        <line x1="14" y1="27" x2="26" y2="27" stroke="currentColor" strokeWidth="0.8"/>
        <path d="M18 40 L30 40" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <path d="M24 36 L24 40" stroke="currentColor" strokeWidth="1"/>
        <circle cx="34" cy="30" r="8" stroke="currentColor" strokeWidth="1"/>
        <path d="M31 30 L33 32 L37 28" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'MAKER-FIRST DOCS',
    title: 'Maker-First Documentation',
    body: 'Every product page includes wiring diagrams, pinouts, and example code. We ship knowledge alongside hardware — because a component without context is just a paperweight.',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-12 h-12">
        <rect x="8" y="10" width="32" height="22" rx="1" stroke="currentColor" strokeWidth="1"/>
        <path d="M16 32 L16 38 M32 32 L32 38" stroke="currentColor" strokeWidth="1"/>
        <path d="M12 38 L36 38" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <circle cx="24" cy="21" r="5" stroke="currentColor" strokeWidth="1"/>
        <path d="M21.5 21 L23.5 23 L27 19" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M30 14 L36 14 L36 18" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'SAME-DAY DISPATCH',
    title: 'Same-Day Dispatch',
    body: 'Order before 3PM, ships today. We process, pack, and hand off to carriers the same afternoon. Because your project timeline shouldn\'t slip waiting for a resistor.',
  },
];

export default function WhyPiratech() {
  const { ref, inView } = useReveal();

  return (
    <section
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: '#111418' }}
    >
      {/* Watermark */}
      <span className="section-number">05</span>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="mb-16">
          <p
            className={`font-mono text-[11px] tracking-[0.2em] uppercase mb-4 transition-all duration-600 ${
              inView ? 'opacity-60' : 'opacity-0'
            }`}
            style={{ color: 'var(--color-zinc)' }}
          >
            Why Piratech
          </p>
          <h2
            className={`font-mono font-light text-white transition-all duration-700 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontSize: 'clamp(32px, 5vw, 52px)', transitionDelay: '80ms' }}
          >
            The Difference.
          </h2>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5">
          {PILLARS.map((p, i) => (
            <div key={p.label} className="bg-[#111418]">
              <div
                className={`group p-10 transition-all duration-700 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${100 + i * 120}ms` }}
              >
                {/* Icon */}
                <div className="mb-6 transition-colors duration-300 group-hover:text-lime-pira" style={{ color: 'var(--color-cyan)' }}>
                  {p.icon}
                </div>

                {/* Micro label */}
                <p className="font-mono text-[11px] tracking-[0.18em] uppercase mb-3" style={{ color: 'var(--color-zinc)' }}>
                  {p.label}
                </p>

                {/* Title */}
                <h3 className="font-mono text-[20px] font-semibold text-white mb-4 leading-tight">
                  {p.title}
                </h3>

                {/* Body */}
                <p className="font-sans text-[15px] leading-[1.75]" style={{ color: 'var(--color-zinc)' }}>
                  {p.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Separator */}
        <div className="separator-dots mt-16" />
      </div>
    </section>
  );
}
