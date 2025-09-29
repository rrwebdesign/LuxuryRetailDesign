import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Statement from '@/components/Statement';
import ClientShowcase from '@/components/ClientShowcase';
import ProjectGallery from '@/components/ProjectGallery';
import Services from '@/components/Services';
import CallToAction from '@/components/CallToAction';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Statement />
      <ClientShowcase />
      <ProjectGallery />
      <Services />
      <CallToAction />
      <Footer />
    </div>
  );
}