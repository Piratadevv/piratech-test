import { useRef, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { supabase } from '../lib/supabase';

export default function Newsletter({ onSuccess }: { onSuccess?: () => void }) {
  const { ref, inView } = useReveal();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      const subscribe = async () => {
        await supabase
          .from('newsletter_subscribers')
          .insert({ email });
      };
      subscribe().catch(err => console.error(err));
      setStatus('success');
      setEmail('');
      onSuccess?.();
    }
  };

  return (
    <section
      className="relative py-24 md:py-36 overflow-hidden pcb-bg"
      style={{ background: 'var(--color-space)' }}
    >
      {/* Watermark */}
      <span className="section-number">08</span>

      <div
        ref={ref}
        className={`relative z-10 max-w-[680px] mx-auto px-6 md:px-10 text-center transition-all duration-700 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase mb-6" style={{ color: 'var(--color-zinc)' }}>
          Join the Community
        </p>
        <h2
          className="font-mono font-light text-white mb-4"
          style={{ fontSize: 'clamp(32px, 6vw, 48px)' }}
        >
          JOIN THE BUILD.
        </h2>
        <p className="font-sans text-[17px] leading-[1.7] mb-10" style={{ color: 'var(--color-zinc)' }}>
          New arrivals, project tutorials, and restocks.{' '}
          <span className="text-white">No spam. Just signal.</span>
        </p>

        {status === 'success' ? (
          <div
            className="font-mono text-[14px] tracking-[0.08em] py-4 px-6 mb-8"
            style={{
              border: '1px solid rgba(184,244,0,0.3)',
              color: 'var(--color-lime)',
              background: 'rgba(184,244,0,0.05)',
            }}
          >
            ✓ You're on the list. Signal incoming.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 mb-8">
            <div
              className="flex-1 flex items-center relative"
              style={{ border: '1px solid var(--color-cyan)', borderRight: 'none' }}
              onClick={() => inputRef.current?.focus()}
            >
              <span className="font-mono text-[13px] pl-4 select-none" style={{ color: 'var(--color-cyan)' }}>
                &gt;
              </span>
              <input
                ref={inputRef}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="enter@youremail.com"
                className="flex-1 bg-transparent font-mono text-[13px] text-white px-3 py-4 outline-none placeholder:text-white/20 tracking-[0.04em]"
                required
              />
              <span className="cursor-blink font-mono text-white/70 pr-3">_</span>
            </div>
            <button
              type="submit"
              className="font-mono text-[13px] tracking-[0.1em] uppercase px-6 py-4 flex-shrink-0 transition-all duration-200 hover:shadow-lime-glow"
              style={{ background: 'var(--color-lime)', color: 'var(--color-space)' }}
            >
              Subscribe
            </button>
          </form>
        )}

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-6">
          {['Weekly restocks', 'Project tutorials', 'Unsubscribe anytime'].map((t) => (
            <span key={t} className="font-mono text-[11px] tracking-[0.08em]" style={{ color: 'var(--color-zinc)' }}>
              ✓ {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
