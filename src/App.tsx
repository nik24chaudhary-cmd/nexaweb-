import Navbar from "./components/Navbar";
import ParticleBackground from "./components/ParticleBackground";
import InteractiveHero from "./components/InteractiveHero";
import ServiceMesh from "./components/ServiceMesh";
import PortfolioShowcase from "./components/PortfolioShowcase";
import PortfolioTemplates from "./components/PortfolioTemplates";
import TestimonialSlider from "./components/TestimonialSlider";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen w-full bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/25 selection:text-cyan-200 antialiased overflow-x-hidden">
      
      {/* Immersive 3D/Ambient backgrounds */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <ParticleBackground />
      </div>

      {/* Main visual frame overlays */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />
        
        <main className="flex-grow">
          <InteractiveHero />
          <ServiceMesh />
          <PortfolioShowcase />
          <PortfolioTemplates />
          <TestimonialSlider />
          <ContactSection />
        </main>
        
        <Footer />
      </div>

    </div>
  );
}
