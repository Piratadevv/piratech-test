import { useReveal } from '../hooks/useReveal';
import { useNavigate } from 'react-router-dom';

const CATEGORIES = [
  {
    name: 'Arduino Boards',
    desc: 'Official and compatible Arduino boards for every skill level and project scale.',
    count: '47',
    accent: '#b8f400',
    icon: (
      <svg viewBox="0 0 120 80" fill="none" className="w-full h-full">
        <rect x="10" y="20" width="100" height="40" rx="2" stroke="currentColor" strokeWidth="1"/>
        <circle cx="30" cy="40" r="6" stroke="currentColor" strokeWidth="1"/>
        <circle cx="50" cy="40" r="6" stroke="currentColor" strokeWidth="1"/>
        <rect x="70" y="30" width="30" height="20" rx="1" stroke="currentColor" strokeWidth="1"/>
        <line x1="10" y1="40" x2="24" y2="40" stroke="currentColor" strokeWidth="0.8"/>
        <line x1="36" y1="40" x2="44" y2="40" stroke="currentColor" strokeWidth="0.8"/>
        <line x1="56" y1="40" x2="70" y2="40" stroke="currentColor" strokeWidth="0.8"/>
        <line x1="20" y1="20" x2="20" y2="12" stroke="currentColor" strokeWidth="0.8"/>
        <line x1="30" y1="20" x2="30" y2="12" stroke="currentColor" strokeWidth="0.8"/>
        <line x1="40" y1="20" x2="40" y2="12" stroke="currentColor" strokeWidth="0.8"/>
        <line x1="50" y1="20" x2="50" y2="12" stroke="currentColor" strokeWidth="0.8"/>
        <line x1="60" y1="20" x2="60" y2="12" stroke="currentColor" strokeWidth="0.8"/>
      </svg>
    ),
  },
  {
    name: 'ESP32 / Wi-Fi Modules',
    desc: 'Dual-core wireless SoCs for IoT, BLE, and Wi-Fi applications at any scale.',
    count: '38',
    accent: '#4df0c0',
    icon: (
      <svg viewBox="0 0 120 80" fill="none" className="w-full h-full">
        <rect x="30" y="15" width="60" height="50" rx="2" stroke="currentColor" strokeWidth="1"/>
        <rect x="40" y="25" width="40" height="30" rx="1" stroke="currentColor" strokeWidth="0.8"/>
        <path d="M15 35 Q10 40 15 45" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <path d="M10 30 Q2 40 10 50" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <path d="M105 35 Q110 40 105 45" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <path d="M110 30 Q118 40 110 50" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <circle cx="60" cy="40" r="4" stroke="currentColor" strokeWidth="1"/>
        <circle cx="60" cy="40" r="1.5" fill="currentColor"/>
      </svg>
    ),
  },
  {
    name: 'Raspberry Pi',
    desc: 'Full Linux SBCs from the Pi Zero to Pi 5 — run real applications, vision, and ML.',
    count: '24',
    accent: '#f59e0b',
    icon: (
      <svg viewBox="0 0 120 80" fill="none" className="w-full h-full">
        <rect x="15" y="10" width="90" height="60" rx="3" stroke="currentColor" strokeWidth="1"/>
        <rect x="25" y="20" width="40" height="25" rx="1" stroke="currentColor" strokeWidth="1"/>
        <circle cx="80" cy="25" r="8" stroke="currentColor" strokeWidth="1"/>
        <circle cx="80" cy="25" r="3" fill="currentColor"/>
        <rect x="25" y="52" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="0.8"/>
        <rect x="38" y="52" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="0.8"/>
        <rect x="51" y="52" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="0.8"/>
        <line x1="15" y1="35" x2="8" y2="35" stroke="currentColor" strokeWidth="1"/>
        <line x1="15" y1="45" x2="8" y2="45" stroke="currentColor" strokeWidth="1"/>
        <line x1="105" y1="35" x2="112" y2="35" stroke="currentColor" strokeWidth="1"/>
        <line x1="105" y1="45" x2="112" y2="45" stroke="currentColor" strokeWidth="1"/>
      </svg>
    ),
  },
  {
    name: 'Sensors & Modules',
    desc: 'Temperature, IMU, proximity, gas, optical — the full spectrum of sensing primitives.',
    count: '143',
    accent: '#b8f400',
    icon: (
      <svg viewBox="0 0 120 80" fill="none" className="w-full h-full">
        <circle cx="60" cy="40" r="25" stroke="currentColor" strokeWidth="1"/>
        <circle cx="60" cy="40" r="15" stroke="currentColor" strokeWidth="0.6" strokeDasharray="4 2"/>
        <circle cx="60" cy="40" r="5" stroke="currentColor" strokeWidth="1"/>
        <line x1="60" y1="15" x2="60" y2="8" stroke="currentColor" strokeWidth="1"/>
        <line x1="60" y1="65" x2="60" y2="72" stroke="currentColor" strokeWidth="1"/>
        <line x1="35" y1="40" x2="28" y2="40" stroke="currentColor" strokeWidth="1"/>
        <line x1="85" y1="40" x2="92" y2="40" stroke="currentColor" strokeWidth="1"/>
        <circle cx="60" cy="40" r="1.5" fill="currentColor"/>
      </svg>
    ),
  },
  {
    name: 'Robotics & Actuators',
    desc: 'Servos, steppers, motor drivers, and chassis kits for mobile and articulated builds.',
    count: '89',
    accent: '#4df0c0',
    icon: (
      <svg viewBox="0 0 120 80" fill="none" className="w-full h-full">
        <rect x="35" y="20" width="20" height="40" rx="2" stroke="currentColor" strokeWidth="1"/>
        <rect x="65" y="25" width="15" height="30" rx="1" stroke="currentColor" strokeWidth="1"/>
        <circle cx="45" cy="55" r="8" stroke="currentColor" strokeWidth="1"/>
        <circle cx="72" cy="55" r="6" stroke="currentColor" strokeWidth="1"/>
        <line x1="55" y1="35" x2="65" y2="35" stroke="currentColor" strokeWidth="1"/>
        <line x1="55" y1="45" x2="65" y2="45" stroke="currentColor" strokeWidth="1"/>
        <line x1="20" y1="30" x2="35" y2="30" stroke="currentColor" strokeWidth="0.8"/>
        <line x1="20" y1="40" x2="35" y2="40" stroke="currentColor" strokeWidth="0.8"/>
        <line x1="20" y1="50" x2="35" y2="50" stroke="currentColor" strokeWidth="0.8"/>
        <circle cx="45" cy="55" r="3" fill="currentColor"/>
      </svg>
    ),
  },
  {
    name: 'IoT & Connectivity',
    desc: 'LoRa, Zigbee, MQTT gateways, and cellular modules for always-on deployments.',
    count: '61',
    accent: '#f59e0b',
    icon: (
      <svg viewBox="0 0 120 80" fill="none" className="w-full h-full">
        <path d="M30 55 Q30 20 60 20 Q90 20 90 55" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <path d="M40 55 Q40 30 60 30 Q80 30 80 55" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <path d="M50 55 Q50 40 60 40 Q70 40 70 55" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        <circle cx="60" cy="57" r="4" stroke="currentColor" strokeWidth="1"/>
        <circle cx="60" cy="57" r="1.5" fill="currentColor"/>
        <line x1="60" y1="61" x2="60" y2="70" stroke="currentColor" strokeWidth="1"/>
        <line x1="50" y1="70" x2="70" y2="70" stroke="currentColor" strokeWidth="1"/>
      </svg>
    ),
  },
];

function CategoryCard({ cat, delay }: { cat: typeof CATEGORIES[0]; delay: number }) {
  const { ref, inView } = useReveal();

  return (
    <div
      ref={ref}
      className={`card-border-scan mount-dot group relative rounded-none cursor-pointer transition-all duration-500 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      data-card
      style={{
        background: 'var(--color-carbon)',
        border: '1px solid rgba(255,255,255,0.06)',
        transitionDelay: `${delay}ms`,
      }}
    >
      {/* Illustration */}
      <div
        className="p-8 pb-4 transition-colors duration-300"
        style={{ color: `${cat.accent}60` }}
      >
        <div className="h-20 w-full group-hover:[color:var(--accent)] transition-colors duration-300"
          style={{ '--accent': cat.accent } as React.CSSProperties}
        >
          {cat.icon}
        </div>
      </div>

      {/* Content */}
      <div className="px-8 pb-8">
        <h3 className="font-mono text-[13px] tracking-[0.12em] uppercase font-semibold text-white mb-2">
          {cat.name}
        </h3>
        <p className="font-sans text-[14px] leading-[1.65] mb-5" style={{ color: 'var(--color-zinc)' }}>
          {cat.desc}
        </p>
        <span
          className="font-mono text-[12px] tracking-[0.08em] uppercase transition-colors duration-200 group-hover:opacity-90"
          style={{ color: cat.accent }}
        >
          {cat.count} Products →
        </span>
      </div>
    </div>
  );
}

export default function ProductEcosystem() {
  const { ref, inView } = useReveal();
  const navigate = useNavigate();

  return (
    <section
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: '#000000' }}
    >
      {/* Watermark */}
      <span className="section-number">03</span>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <div ref={ref} className="mb-16">
          <p
            className={`font-mono text-[11px] tracking-[0.2em] uppercase mb-4 transition-all duration-600 ${
              inView ? 'opacity-60' : 'opacity-0'
            }`}
            style={{ color: 'var(--color-zinc)', transitionDelay: '0ms' }}
          >
            Product Ecosystem
          </p>
          <h2
            className={`font-mono font-light leading-tight text-white transition-all duration-700 ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontSize: 'clamp(32px, 5vw, 52px)', transitionDelay: '80ms' }}
          >
            Every Component.<br />One Source.
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {CATEGORIES.map((cat, i) => (
            <div key={cat.name} className="bg-black">
              <CategoryCard cat={cat} delay={i * 80} />
            </div>
          ))}
        </div>

        {/* View all */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={() => navigate('/shop')}
            className="font-mono text-[12px] tracking-[0.12em] uppercase border px-8 py-3.5 transition-all duration-200 hover:border-lime-pira hover:text-white"
            style={{ borderColor: 'rgba(255,255,255,0.12)', color: 'var(--color-zinc)' }}
          >
            View All Categories →
          </button>
        </div>
      </div>
    </section>
  );
}
