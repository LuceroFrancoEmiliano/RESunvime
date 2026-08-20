import Navbar from '../components/layout/Navbar/Navbar';
import HeroSection from '../components/home/HeroSection';
import SchoolsSection from '../components/home/SchoolsSection';
import UnvimeShowcase from '../components/home/UnvimeShowcase';
import HowItWorksSection from '../components/home/HowItWorksSection';
import Footer from '../components/layout/Footer/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-between">
      {/* 1. Navbar con contraste dinámico y menú de usuario */}
      <Navbar />

      {/* 2. Hero con buscador y estadísticas rápidas */}
      <HeroSection />

      {/* 3. Sección de Escuelas UNViMe (Compactas, todas visibles) */}
      <SchoolsSection />

      {/* 4. Showcase con Foto Institucional de la UNViMe */}
      <UnvimeShowcase />

      {/* 5. Sección Final: Cómo Funciona la resUNViMe (100% Gratis para todos) */}
      <HowItWorksSection />

      {/* 6. Footer Institucional */}
      <Footer />
    </main>
  );
}