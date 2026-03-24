import Navbar from '@/components/Navbar';
import HeroMural from '@/components/HeroMural';
import BrandMarquee from '@/components/BrandMarquee';
import Nosotros from '@/components/Nosotros';
import Servicios from '@/components/Servicios';
import Contacto from '@/components/Contacto';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroMural />
      <BrandMarquee />
      <div id="productos">
        <Nosotros />
        <Servicios />
        <Contacto />
      </div>
      <Footer />
    </main>
  );
}
