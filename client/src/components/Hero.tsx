import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-black to-zinc-900">
      {/* Floating Gold Animation */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-accent rounded-full blur-2xl animate-pulse delay-1000"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-5xl">
        <div className="mb-8">
          <p className="font-serif text-sm tracking-[0.4em] uppercase text-primary mb-8" data-testid="text-hero-tagline">
            Luxury Retail Design Excellence
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-8" data-testid="text-hero-title">
            Crafting <span className="text-primary font-medium">Extraordinary</span><br />
            Retail Experiences
          </h1>
          <p className="font-sans text-lg md:text-xl font-light tracking-wide leading-relaxed text-white/80 mb-12 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
            For the world's most prestigious brands including LV, Dior, Guerlain, and YSL.
            We transform retail spaces into luxury destinations.
          </p>
        </div>

        <Button 
          variant="outline"
          size="lg"
          className="border-primary text-white hover:bg-primary hover:text-black transition-all duration-500 px-12 py-6 text-sm tracking-widest uppercase hover:scale-105 transform"
          data-testid="button-hero-cta"
          onClick={() => console.log('Discover our work clicked')}
        >
          Discover Our Work
        </Button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-0.5 h-6 bg-current"></div>
        </div>
      </div>
    </section>
  );
}