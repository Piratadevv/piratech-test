import { Github, Instagram, Youtube, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Footer({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const navigate = useNavigate();
  return (
    <footer
      className="relative pcb-bg"
      style={{
        background: 'var(--color-space)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Col 1: Brand */}
          <div>
            <div className="font-mono text-lg tracking-[0.15em] uppercase font-semibold mb-4">
              <span style={{ color: '#b8f400' }}>&gt;&nbsp;</span>
              <span className="text-white">PIRATECH</span>
            </div>
            <p className="font-sans text-[14px] leading-[1.7] mb-6" style={{ color: 'var(--color-zinc)' }}>
              Innovation infrastructure for makers, engineers, and builders.
              From component to creation.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-4">
              {[
                { Icon: Github, label: 'GitHub' },
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Youtube, label: 'YouTube' },
                { Icon: MessageSquare, label: 'Discord' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="transition-colors duration-200 hover:text-white"
                  style={{ color: 'var(--color-zinc)' }}
                >
                  <Icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Shop */}
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase mb-6" style={{ color: 'var(--color-zinc)' }}>
              Shop
            </p>
            <ul className="space-y-3">
              {SHOP_LINKS.map((l) => (
                <li key={l}>
                  <button
                    onClick={() => navigate(l === 'Shop' ? '/shop' : '#')}
                    className="font-mono text-[13px] tracking-[0.04em] transition-colors duration-200 hover:text-white"
                    style={{ color: 'rgba(122,132,148,0.8)', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                  >
                    {l}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Info */}
          <div>
            <p className="font-mono text-[11px] tracking-[0.18em] uppercase mb-6" style={{ color: 'var(--color-zinc)' }}>
              Info
            </p>
            <ul className="space-y-3">
              {INFO_LINKS.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="font-mono text-[13px] tracking-[0.04em] transition-colors duration-200 hover:text-white"
                    style={{ color: 'rgba(122,132,148,0.8)' }}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-6 gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="font-mono text-[12px] tracking-[0.06em]" style={{ color: 'rgba(122,132,148,0.5)' }}>
            © 2025 Piratech. Built for Builders.
          </p>
          <p className="font-mono text-[12px] tracking-[0.06em]" style={{ color: 'rgba(122,132,148,0.5)' }}>
            Morocco 🇲🇦 · Ships Worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
