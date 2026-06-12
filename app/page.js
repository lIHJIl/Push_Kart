import HeroSection from '@/components/home/HeroSection';
import MarqueeStrip from '@/components/home/MarqueeStrip';
import CategoryGrid from '@/components/home/CategoryGrid';
import TrendingSection from '@/components/home/TrendingSection';
import TrustStrip from '@/components/home/TrustStrip';
import PromoSection from '@/components/home/PromoSection';
import DeliveryAnimation from './components/DeliveryAnimation';

export default function HomePage() {
  return (
    <main className="fade-in-up">
      <HeroSection />

      <DeliveryAnimation />

      <MarqueeStrip />
      <CategoryGrid />
      <TrendingSection />
      <TrustStrip />
      <PromoSection />
    </main>
  );
}
