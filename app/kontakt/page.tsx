import Header from '@/components/header';
import ContactContent from '@/components/contact-content';
import DirectionsSection from '@/components/directions-section';
import Footer from '@/components/footer';

export default function KontaktPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <ContactContent />
      <DirectionsSection />
      <Footer />
    </main>
  );
}
