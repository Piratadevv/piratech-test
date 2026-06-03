import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, ShoppingCart } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  in_stock: boolean;
  description: string;
  image_url: string;
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .maybeSingle();
      setProduct(data);
      setLoading(false);
    };
    fetch();
  }, [id]);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-space)' }}>
        <div className="font-mono text-zinc-pira">Loading...</div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center" style={{ background: 'var(--color-space)' }}>
        <div className="font-mono text-white mb-6">Product not found</div>
        <button onClick={() => navigate('/')} className="font-mono text-cyan-pira hover:text-white transition-colors">
          ← Back to Store
        </button>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--color-space)' }}>
      {/* Nav bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center px-10 nav-scrolled">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 font-mono text-[13px] tracking-[0.1em] uppercase text-zinc-pira hover:text-white transition-colors"
        >
          <ChevronLeft size={16} />
          Back
        </button>
      </div>

      <div className="pt-24 pb-20 px-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div>
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full aspect-square object-cover"
              style={{ filter: 'brightness(0.88) contrast(1.05)', borderRadius: '4px' }}
            />
          </div>

          {/* Details */}
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--color-zinc)' }}>
              {product.category}
            </p>
            <h1 className="font-mono font-light text-white mb-4" style={{ fontSize: '48px' }}>
              {product.name}
            </h1>
            <p className="font-sans text-[17px] leading-[1.7] mb-8" style={{ color: 'var(--color-zinc)' }}>
              {product.description}
            </p>

            {/* Price & Stock */}
            <div className="flex items-center gap-4 mb-8">
              <span className="font-mono text-[32px] font-light text-white">${product.price.toFixed(2)}</span>
              {product.in_stock ? (
                <span
                  className="font-mono text-[11px] tracking-[0.12em] uppercase px-3 py-2"
                  style={{ background: 'rgba(184,244,0,0.1)', color: 'var(--color-lime)', border: '1px solid rgba(184,244,0,0.2)' }}
                >
                  In Stock
                </span>
              ) : (
                <span
                  className="font-mono text-[11px] tracking-[0.12em] uppercase px-3 py-2"
                  style={{ background: 'rgba(255,107,107,0.1)', color: '#ff6b6b', border: '1px solid rgba(255,107,107,0.2)' }}
                >
                  Out of Stock
                </span>
              )}
            </div>

            {/* CTA */}
            <button
              onClick={handleAddToCart}
              disabled={!product.in_stock || added}
              className={`w-full font-mono text-[13px] tracking-[0.1em] uppercase py-4 flex items-center justify-center gap-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
                added ? 'text-white' : 'text-slate-900 hover:shadow-lime-glow'
              }`}
              style={{
                background: added ? 'rgba(184,244,0,0.3)' : 'var(--color-lime)',
                color: added ? 'var(--color-lime)' : 'var(--color-space)',
              }}
            >
              {added ? (
                <>
                  ✓ Added to Build
                </>
              ) : (
                <>
                  <ShoppingCart size={16} />
                  Add to Build
                </>
              )}
            </button>

            {/* Specs */}
            <div className="mt-12 pt-8 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase mb-6" style={{ color: 'var(--color-zinc)' }}>
                Details
              </p>
              <div className="space-y-3 font-mono text-[13px]">
                <div className="flex justify-between">
                  <span style={{ color: 'var(--color-zinc)' }}>SKU</span>
                  <span className="text-white">{product.id.slice(0, 8).toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--color-zinc)' }}>Category</span>
                  <span className="text-white">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--color-zinc)' }}>Availability</span>
                  <span className="text-white">{product.in_stock ? 'In Stock' : 'Out of Stock'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
