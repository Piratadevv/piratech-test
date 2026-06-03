import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TICKER_ITEMS = [
  'ARDUINO BOARDS', 'ESP32 MODULES', 'RASPBERRY PI', 'SENSORS',
  'ACTUATORS', 'ROBOTICS KITS', 'DEVELOPMENT TOOLS', 'IOT SOLUTIONS',
  'POWER MODULES', 'DISPLAY MODULES',
];

const TYPING_SEQUENCES = [
  'GPIO_2 ......... DIGITAL_IN',
  'VCC ............ 3.3V / 5V',
  'CLK ............ 240MHz',
  'FLASH .......... 16MB',
  'UART_TX ........ PIN_1',
  'SDA ............ PIN_21',
  'PWM ............ 8ch / 16bit',
];

function TypingOverlay() {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState('');
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    const target = TYPING_SEQUENCES[lineIndex % TYPING_SEQUENCES.length];
    if (charIndex < target.length) {
      const t = setTimeout(() => {
        setCurrentLine(target.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, 45);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setLines((prev) => [...prev.slice(-5), target]);
        setCurrentLine('');
        setCharIndex(0);
        setLineIndex((i) => i + 1);
      }, 800);
      return () => clearTimeout(t);
    }
  }, [charIndex, lineIndex]);

  return (
    <div className="absolute inset-0 flex flex-col justify-end p-6 pointer-events-none select-none">
      <div className="font-mono text-[10px] md:text-[11px] tracking-wider text-lime-pira/70 space-y-1">
        {lines.map((l, i) => (
          <div key={i} className="opacity-50">{l}</div>
        ))}
        <div className="flex items-center gap-1">
          <span className="text-lime-pira">{currentLine}</span>
          <span className="w-[2px] h-3 bg-lime-pira cursor-blink inline-block" />
        </div>
      </div>
    </div>
  );
}

function BoardSVG() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow behind board */}
      <div
        className="absolute w-64 h-64 md:w-96 md:h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(184,244,0,0.06) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      {/* Board image from Pexels */}
      <img
        src="https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=800"
        alt="Development board"
        className="board-float relative z-10 w-[280px] md:w-[420px] lg:w-[520px] object-cover"
        style={{
          borderRadius: '4px',
          boxShadow: '0 0 80px rgba(184,244,0,0.1), 0 0 160px rgba(77,240,192,0.05)',
          filter: 'brightness(0.92) contrast(1.05) saturate(0.9)',
        }}
      />
      {/* Edge light */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-24"
        style={{
          background: 'radial-gradient(ellipse, rgba(184,244,0,0.12) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
      />
      <TypingOverlay />
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col overflow-hidden pcb-bg scanlines"
      style={{ background: 'var(--color-space)' }}
    >
      {/* Circuit trace background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <svg
          width="100%" height="100%"
          className="absolute inset-0 opacity-[0.015]"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern id="circuit" x="0" y="0" width="160" height="160" patternUnits="userSpaceOnUse">
              <path d="M0 40 H60 V0" stroke="white" fill="none" strokeWidth="0.5"/>
              <path d="M100 0 V80 H160" stroke="white" fill="none" strokeWidth="0.5"/>
              <path d="M0 120 H80 V160" stroke="white" fill="none" strokeWidth="0.5"/>
              <path d="M160 100 H100 V120 H60" stroke="white" fill="none" strokeWidth="0.5"/>
              <circle cx="60" cy="40" r="2.5" fill="white"/>
              <circle cx="100" cy="80" r="2.5" fill="white"/>
              <circle cx="80" cy="120" r="2.5" fill="white"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#circuit)"/>
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col lg:flex-row items-center pt-24 pb-0 px-6 md:px-10 lg:px-16 max-w-[1600px] mx-auto w-full gap-8 lg:gap-0">
        {/* Left: Text */}
        <div className="flex flex-col items-start justify-center lg:w-1/2 lg:pr-12">
          {/* Pre-label */}
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-zinc-pira mb-8 flex items-center gap-3">
            <span className="w-8 h-px bg-lime-pira inline-block" />
            Electronics Infrastructure
          </div>

          {/* Main headline */}
          <h1
            className="font-mono font-extralight leading-none tracking-[0.02em] text-white mb-6"
            style={{ fontSize: 'clamp(56px, 8vw, 92px)' }}
          >
            BUILD<br />
            <span style={{ color: 'var(--color-lime)' }}>ANYTHING.</span>
          </h1>

          <p className="font-sans text-[17px] text-zinc-pira leading-[1.7] mb-10 max-w-[540px]">
            Arduino. ESP32. Raspberry Pi. Sensors. Robotics. IoT.{' '}
            <span className="text-white">Everything you need</span> to go from idea to invention.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-5">
            <button
              onClick={() => navigate('/shop')}
              className="group flex items-center gap-3 font-mono text-[13px] tracking-[0.1em] uppercase px-6 py-3.5 transition-all duration-200"
              style={{
                background: 'var(--color-lime)',
                color: 'var(--color-space)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px 0px rgba(184,244,0,0.35)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = 'none';
              }}
            >
              Explore Components
              <ArrowRight size={14} strokeWidth={2.5} className="transition-transform group-hover:translate-x-1" />
              <span className="cursor-blink">_</span>
            </button>

            <a
              href="#"
              className="font-mono text-[13px] tracking-[0.08em] uppercase transition-colors duration-200 hover:opacity-80"
              style={{ color: 'var(--color-cyan)' }}
            >
              View Documentation ↗
            </a>
          </div>

          {/* Micro spec row */}
          <div className="flex flex-wrap gap-6 mt-12 font-mono text-[11px] text-zinc-pira tracking-[0.08em]">
            {['10K+ Components', '3-Day Delivery', '50K+ Makers'].map((s) => (
              <span key={s} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-lime-pira inline-block" />
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Board */}
        <div className="relative lg:w-1/2 w-full flex-1 min-h-[320px] lg:min-h-[600px]">
          <BoardSVG />
        </div>
      </div>

      {/* Ticker */}
      <div
        className="relative z-10 overflow-hidden border-t w-full mt-4"
        style={{ borderColor: 'rgba(255,255,255,0.06)' }}
      >
        <div className="ticker-track py-4">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} className="font-mono text-[11px] tracking-[0.15em] uppercase text-zinc-pira/60 mx-8 whitespace-nowrap">
              {item}
              <span className="mx-8 opacity-30">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
