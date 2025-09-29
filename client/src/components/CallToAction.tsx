import { Button } from '@/components/ui/button';

export default function CallToAction() {
  return (
    <section className="py-32 px-8 bg-gradient-to-r from-zinc-900 to-black text-center">
      <div className="max-w-4xl mx-auto">
        <h2 className="font-serif text-4xl md:text-6xl font-light text-white mb-8" data-testid="text-cta-title">
          Ready to Transform Your Space?
        </h2>
        <p className="text-lg font-light tracking-wide text-white/70 mb-12 max-w-2xl mx-auto" data-testid="text-cta-description">
          Partner with RETAILHOUSE to create extraordinary retail experiences that captivate luxury customers and elevate your brand.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button 
            variant="outline"
            size="lg"
            className="border-primary text-white hover:bg-primary hover:text-black transition-all duration-500 px-12 py-6 text-sm tracking-widest uppercase"
            data-testid="button-cta-contact"
            onClick={() => console.log('Start a project clicked')}
          >
            Start a Project
          </Button>
          <Button 
            variant="ghost"
            size="lg"
            className="text-white hover:text-primary transition-colors duration-300 px-12 py-6 text-sm tracking-widest uppercase"
            data-testid="button-cta-portfolio"
            onClick={() => console.log('View full portfolio clicked')}
          >
            View Full Portfolio
          </Button>
        </div>
      </div>
    </section>
  );
}