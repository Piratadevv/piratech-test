import { useReveal } from '../hooks/useReveal';

const LOGOS = [
  { name: 'MIT Media Lab', abbr: 'MIT' },
  { name: 'SparkFun Electronics', abbr: 'SFE' },
  { name: 'Maker Faire', abbr: 'MKF' },
  { name: 'Adafruit Industries', abbr: 'ADA' },
  { name: 'Hack Club', abbr: 'HC' },
  { name: 'FIRST Robotics', abbr: 'FRC' },
];

function InstitutionLogo({ name, abbr }: { name: string; abbr: string }) {
  return (
    <div
      className="flex flex-col items-center gap-1.5 opacity-40 hover:opacity-70 transition-opacity duration-300"
      title={name}
    >
      <div
        className="w-16 h-10 flex items-center justify-center font-mono text-[11px] tracking-[0.2em] font-bold"
        style={{ color: 'var(--color-zinc)' }}
      >
        {abbr}
      </div>
    </div>
  );
}

export default function BrandProof() {
  const { ref, inView } = useReveal();

  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ background: 'var(--color-carbon)' }}
    >
      {/* Watermark */}
      <span className="section-number">02</span>

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto px-6 md:px-10 flex flex-col items-center text-center">
        {/* Label */}
        <p
          className={`font-mono text-[11px] tracking-[0.2em] uppercase mb-12 transition-all duration-700 ${
            inView ? 'opacity-60' : 'opacity-0 translate-y-4'
          }`}
          style={{ color: 'var(--color-zinc)' }}
        >
          Used in Labs, Classrooms &amp; Garages Worldwide
        </p>

        {/* Logos row */}
        <div
          className={`flex flex-wrap justify-center gap-x-12 gap-y-6 mb-16 transition-all duration-700 delay-100 ${
            inView ? 'opacity-100' : 'opacity-0 translate-y-4'
          }`}
        >
          {LOGOS.map((l) => (
            <InstitutionLogo key={l.abbr} {...l} />
          ))}
        </div>

        {/* Divider */}
        <div className="w-16 h-px bg-white/10 mb-12" />

        {/* Quote — only serif moment */}
        <blockquote
          className={`max-w-[580px] transition-all duration-700 delay-200 ${
            inView ? 'opacity-100' : 'opacity-0 translate-y-4'
          }`}
        >
          <p
            className="text-[24px] md:text-[28px] font-light leading-[1.5] text-white/90 mb-5"
            style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic' }}
          >
            "Piratech is where our robotics team gets everything. Fast, reliable, real parts."
          </p>
          <cite className="font-mono text-[12px] tracking-[0.12em] not-italic" style={{ color: 'var(--color-zinc)' }}>
            — OMAR BENALI · TEAM CAPTAIN · FRC TEAM 7892
          </cite>
        </blockquote>
      </div>
    </section>
  );
}
