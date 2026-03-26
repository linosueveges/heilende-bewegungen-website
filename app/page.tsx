import Header from '@/components/header';
import HeroSection from '@/components/hero-section';
import PhilosophySection from '@/components/philosophy-section';
import ServicesPreview from '@/components/services-preview';
import CoursesSection from '@/components/courses-section';
import ReviewsSection from '@/components/reviews-section';
import VoucherSection from '@/components/voucher-section';
import CTASection from '@/components/cta-section';
import Footer from '@/components/footer';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesPreview />
      <PhilosophySection />
      <CoursesSection />
      <ReviewsSection />
      <VoucherSection />
      <CTASection />
      <Footer />
    </main>
  );
}
