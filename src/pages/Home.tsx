import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Nav from '../components/Nav';
import Hero from '../components/Hero';
import BrandProof from '../components/BrandProof';
import ProductEcosystem from '../components/ProductEcosystem';
import FeaturedBoard from '../components/FeaturedBoard';
import WhyPiratech from '../components/WhyPiratech';
import CommunityBuilds from '../components/CommunityBuilds';
import StatsStrip from '../components/StatsStrip';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

export default function Home() {
  const navigate = useNavigate();
  const [newsletter, setNewsletter] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ background: 'var(--color-space)' }}>
      <Nav onNavigate={navigate} />
      <Hero onShop={() => navigate('/shop')} />
      <BrandProof />
      <ProductEcosystem onProductsClick={() => navigate('/shop')} />
      <FeaturedBoard onAddClick={() => navigate('/shop')} />
      <WhyPiratech />
      <CommunityBuilds />
      <StatsStrip />
      <Newsletter onSuccess={() => setNewsletter(true)} />
      <Footer onNavigate={navigate} />
    </div>
  );
}
