import { useEffect, useState } from 'react';
import { Search, ShoppingCart, Menu, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Nav({ onNavigate }: { onNavigate?: (path: string) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const links = ['Shop', 'Products', 'About', 'Docs'];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-6 md:px-10 transition-all duration-300 ${
          scrolled ? 'nav-scrolled' : 'nav-transparent'
        }`}
      >
        {/* Logo */}
        <a href="/" className="flex items-center gap-0 font-mono text-sm tracking-widest uppercase select-none">
          <span
            className="transition-colors duration-300"
            style={{ color: scrolled ? '#b8f400' : 'rgba(255,255,255,0.5)' }}
          >
            &gt;&nbsp;
          </span>
          <span className="text-white font-semibold tracking-[0.15em]">PIRATECH</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <button
              key={l}
              onClick={() => navigate(l === 'Shop' ? '/shop' : '#')}
              className="font-mono text-[13px] tracking-[0.1em] uppercase text-zinc-pira hover:text-white transition-colors duration-200"
            >
              {l}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <button aria-label="Search" className="text-zinc-pira hover:text-white transition-colors">
            <Search size={18} strokeWidth={1.5} />
          </button>
          <button aria-label="Cart" className="flex items-center gap-1.5 font-mono text-[13px] tracking-[0.1em] uppercase text-zinc-pira hover:text-white transition-colors">
            <ShoppingCart size={18} strokeWidth={1.5} />
            <span>[0]</span>
          </button>
          <button
            aria-label="Menu"
            className="md:hidden text-zinc-pira hover:text-white transition-colors"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100] bg-space-950 pcb-bg flex flex-col">
          <div className="flex justify-between items-center h-16 px-6">
            <span className="font-mono text-sm tracking-[0.15em] uppercase font-semibold">
              <span style={{ color: '#b8f400' }}>&gt;&nbsp;</span>PIRATECH
            </span>
            <button onClick={() => setMenuOpen(false)} className="text-zinc-pira hover:text-white">
              <X size={22} strokeWidth={1.5} />
            </button>
          </div>
          <div className="flex flex-col items-start px-8 pt-12 gap-8">
            {links.map((l) => (
              <button
                key={l}
                onClick={() => {
                  setMenuOpen(false);
                  navigate(l === 'Shop' ? '/shop' : '#');
                }}
                className="font-mono text-4xl font-light tracking-[0.05em] text-white hover:text-lime-pira transition-colors"
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
