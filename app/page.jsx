import Navbar from '@/components/Navbar';
import HeroTerminal from '@/components/HeroTerminal';
import Logos from '@/components/Logos';
import Features from '@/components/Features';
import Pricing from '@/components/Pricing';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroTerminal />
        <Logos />
        <Features />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
