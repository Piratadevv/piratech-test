import { useReveal } from '../hooks/useReveal';
import { useNavigate } from 'react-router-dom';

const SPECS = [
  { key: 'MCU', dots: 12, value: 'Xtensa LX7 Dual Core' },
  { key: 'FLASH', dots: 10, value: '16MB' },
  { key: 'RAM', dots: 11, value: '8MB PSRAM' },
  { key: 'WIRELESS', dots: 8, value: 'Wi-Fi 6 + Bluetooth 5' },
  { key: 'GPIO', dots: 11, value: '45 Pins' },
  { key: 'VOLTAGE', dots: 8, value: '3.3V / 5V Tolerant' },
  { key: 'ADC', dots: 12, value: '12-bit / 20ch' },
  { key: 'CLOCK', dots: 10, value: '240 MHz Max' },
];

function OscilloscopeWave() {
  const points = Array.from({ length: 200 }, (_, i) => {
    const x = (i / 199) * 200;
    const y = 20 + Math.sin((i / 199) * Math.PI * 6) * 8 + Math.sin((i / 199) * Math.PI * 14) * 3;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="absolute inset-0 flex items-center pointer-events-none overflow-hidden">
      <svg
        className="oscilloscope-wave absolute"
        width="400%" height="80"
        style={{ opacity: 0.04, left: '-100%' }}
        preserveAspectRatio="none"
      >
        <polyline
          points={`${points} ${Array.from({ length: 200 }, (_, i) => {
            const x = 200 + (i / 199) * 200;
            const y = 20 + Math.sin((i / 199) * Math.PI * 6) * 8 + Math.sin((i / 199) * Math.PI * 14) * 3;
            return `${x},${y}`;
          }).join(' ')}`}
          fill="none"
          stroke="#4df0c0"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}

export default function FeaturedBoard() {
  const { ref, inView } = useReveal();
  const navigate = useNavigate();

  return (
    <section
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: 'var(--color-space)' }}
    >
      {/* Watermark */}
      <span className="section-number">04</span>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
        {/* Header label */}
        <p
          className={`font-mono text-[11px] tracking-[0.2em] uppercase mb-16 transition-all duration-600 ${
            inView ? 'opacity-60' : 'opacity-0'
          }`}
          style={{ color: 'var(--color-zinc)' }}
        >
          Featured Board
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 lg:gap-0 items-center">
          {/* Left: Product Image */}
          <div
            className={`transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="relative">
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-sm"
                style={{
                  background: 'radial-gradient(ellipse at 40% 50%, rgba(77,240,192,0.06) 0%, transparent 70%)',
                  filter: 'blur(40px)',
                }}
              />
              <img
                src="https://images.pexels.com/photos/1432675/pexels-photo-1432675.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="ESP32-S3 DevKit featured board"
                className="relative w-full max-w-[600px] object-cover"
                style={{
                  filter: 'brightness(0.88) contrast(1.05) saturate(0.85)',
                  boxShadow: '0 40px 120px rgba(0,0,0,0.6), 0 0 60px rgba(77,240,192,0.04)',
                }}
              />
              {/* Overlay label */}
              <div
                className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.15em] uppercase px-3 py-1.5"
                style={{
                  background: 'rgba(0,0,0,0.7)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: 'var(--color-cyan)',
                }}
              >
                ESP32-S3 DevKit-C1
              </div>
            </div>
          </div>

          {/* Right: Spec sheet */}
          <div
            className={`lg:pl-16 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <h2
              className="font-mono font-light text-white mb-3"
              style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}
            >
              ESP32-S3<br />
              <span style={{ color: 'var(--color-lime)' }}>DevKit</span>
            </h2>
            <p className="font-sans text-[15px] mb-10" style={{ color: 'var(--color-zinc)', lineHeight: '1.7' }}>
              The flagship development board for AIoT and edge computing. Wi-Fi 6, dual-core performance, and native USB.
            </p>

            {/* Spec table */}
            <div
              className="relative mb-10"
              style={{
                border: '1px solid rgba(255,255,255,0.07)',
                padding: '24px',
                background: 'var(--color-carbon)',
              }}
            >
              <OscilloscopeWave />
              <div className="relative z-10 space-y-2">
                {SPECS.map(({ key, dots, value }) => (
                  <div key={key} className="flex items-baseline gap-0 font-mono text-[13px]">
                    <span className="tracking-[0.08em] uppercase w-24 flex-shrink-0" style={{ color: 'var(--color-zinc)' }}>
                      {key}
                    </span>
                    <span className="flex-1 text-white/15 tracking-[0.3em] text-[10px] overflow-hidden whitespace-nowrap">
                      {'·'.repeat(dots)}
                    </span>
                    <span className="ml-3 text-white tracking-[0.04em]">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price + CTAs */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-mono text-[28px] font-light text-white">$12.90</span>
              <span
                className="font-mono text-[11px] tracking-[0.12em] uppercase px-2 py-1"
                style={{ background: 'rgba(184,244,0,0.1)', color: 'var(--color-lime)', border: '1px solid rgba(184,244,0,0.2)' }}
              >
                In Stock
              </span>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/shop')}
                className="font-mono text-[13px] tracking-[0.1em] uppercase px-6 py-3.5 transition-all duration-200 hover:shadow-lime-glow"
                style={{ background: 'var(--color-lime)', color: 'var(--color-space)' }}
              >
                [ Add to Build ]
              </button>
              <a
                href="#"
                className="font-mono text-[13px] tracking-[0.08em] uppercase py-3.5 px-1 border-b transition-colors duration-200 hover:opacity-70"
                style={{ color: 'var(--color-cyan)', borderColor: 'var(--color-cyan)' }}
              >
                Full Datasheet ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
