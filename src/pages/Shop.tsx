import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  in_stock: boolean;
  image_url: string;
}

export default function Shop() {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from('products')
        .select('*')
        .order('category', { ascending: true });
      setProducts(data || []);
      setLoading(false);
    };
    fetch();
  }, []);

  const categories = [...new Set(products.map(p => p.category))];
  const filtered = selectedCategory ? products.filter(p => p.category === selectedCategory) : products;

  return (
    <div style={{ background: 'var(--color-space)' }}>
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-10 nav-scrolled">
        <a href="/" className="font-mono text-sm tracking-widest uppercase font-semibold">
          <span style={{ color: '#b8f400' }}>&gt;&nbsp;</span>PIRATECH
        </a>
        <button
          onClick={() => navigate('/')}
          className="font-mono text-[13px] tracking-[0.1em] uppercase text-zinc-pira hover:text-white transition-colors"
        >
          ← Home
        </button>
      </nav>

      <div className="pt-24 pb-20 px-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-mono font-light text-white mb-4" style={{ fontSize: '56px' }}>
            All Components
          </h1>
          <p className="font-sans text-[17px]" style={{ color: 'var(--color-zinc)' }}>
            Browse our complete inventory of electronics and modules.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`font-mono text-[12px] tracking-[0.1em] uppercase px-4 py-2 transition-all duration-200 ${
              selectedCategory === null
                ? 'text-white'
                : 'text-zinc-pira hover:text-white'
            }`}
            style={{
              background: selectedCategory === null ? 'var(--color-lime)' : 'transparent',
              color: selectedCategory === null ? 'var(--color-space)' : undefined,
              border: selectedCategory === null ? 'none' : '1px solid rgba(255,255,255,0.1)',
            }}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`font-mono text-[12px] tracking-[0.1em] uppercase px-4 py-2 transition-all duration-200 ${
                selectedCategory === cat
                  ? 'text-white'
                  : 'text-zinc-pira hover:text-white'
              }`}
              style={{
                background: selectedCategory === cat ? 'var(--color-cyan)' : 'transparent',
                color: selectedCategory === cat ? 'var(--color-space)' : undefined,
                border: selectedCategory === cat ? 'none' : '1px solid rgba(255,255,255,0.1)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="text-center font-mono text-zinc-pira">Loading products...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
            {filtered.map(p => (
              <div key={p.id} className="bg-black">
                <button
                  onClick={() => navigate(`/product/${p.id}`)}
                  className="group w-full text-left p-0 transition-all duration-300 hover:bg-white/5"
                  style={{ border: '1px solid rgba(255,255,255,0.06)' }}
                  data-card
                >
                  <div className="relative overflow-hidden aspect-square bg-carbon-light">
                    <img
                      src={p.image_url}
                      alt={p.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      style={{ filter: 'brightness(0.7) saturate(0.8)' }}
                    />
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <p className="font-mono text-[11px] tracking-[0.12em] uppercase mb-2" style={{ color: 'var(--color-zinc)' }}>
                      {p.category}
                    </p>
                    <h3 className="font-mono text-[14px] text-white mb-2 group-hover:text-lime-pira transition-colors">
                      {p.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[16px] font-semibold text-white">
                        ${p.price.toFixed(2)}
                      </span>
                      <span
                        className="font-mono text-[10px] tracking-[0.1em] uppercase px-2 py-1"
                        style={{
                          background: p.in_stock ? 'rgba(184,244,0,0.1)' : 'rgba(255,107,107,0.1)',
                          color: p.in_stock ? 'var(--color-lime)' : '#ff6b6b',
                          border: p.in_stock ? '1px solid rgba(184,244,0,0.2)' : '1px solid rgba(255,107,107,0.2)',
                        }}
                      >
                        {p.in_stock ? 'Stock' : 'Out'}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
