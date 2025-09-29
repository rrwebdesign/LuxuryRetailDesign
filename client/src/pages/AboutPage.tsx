import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-8 bg-gradient-to-br from-black to-zinc-900">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-light text-white mb-6" data-testid="text-about-title">
            About RETAILHOUSE
          </h1>
          <p className="text-lg text-white/80 max-w-3xl mx-auto" data-testid="text-about-subtitle">
            Crafting extraordinary retail experiences for the world's most prestigious luxury brands 
            since our founding in Leicestershire.
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-primary mb-8" data-testid="text-about-label">
                Our Story
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-light mb-8 text-foreground" data-testid="text-about-story-title">
                Excellence in <span className="text-primary">Retail Design</span>
              </h2>
              <p className="text-lg leading-relaxed text-foreground mb-6" data-testid="text-about-description">
                Based in Leicestershire, we design, manufacture and install projects throughout UK and into Europe. 
                Supporting both the public and private sector, RETAILHOUSE successfully delivers on single or multi-site projects.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground" data-testid="text-about-description-2">
                Working in partnership with our clients, architects and constructors; RETAILHOUSE can help you realise 
                your brand and interior ambitions. We have the expertise, experience & passion to help.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <span className="text-muted-foreground text-lg font-light tracking-wide">
                    Company Image Placeholder
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-8 bg-muted">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-light mb-4 text-foreground" data-testid="text-values-title">
              Our Values
            </h2>
            <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground" data-testid="text-values-subtitle">
              What Drives Excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center" data-testid="value-craftsmanship">
              <div className="w-20 h-20 mx-auto mb-8 border border-primary flex items-center justify-center text-3xl text-primary">
                ◇
              </div>
              <h3 className="font-sans text-xl font-light tracking-wide mb-6 text-foreground">
                Craftsmanship
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Every detail is meticulously planned and executed to the highest standards, 
                ensuring luxury experiences that exceed expectations.
              </p>
            </div>

            <div className="text-center" data-testid="value-innovation">
              <div className="w-20 h-20 mx-auto mb-8 border border-primary flex items-center justify-center text-3xl text-primary">
                ◆
              </div>
              <h3 className="font-sans text-xl font-light tracking-wide mb-6 text-foreground">
                Innovation
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                We continuously push boundaries in retail design, incorporating cutting-edge 
                technology and materials to create immersive brand experiences.
              </p>
            </div>

            <div className="text-center" data-testid="value-partnership">
              <div className="w-20 h-20 mx-auto mb-8 border border-primary flex items-center justify-center text-3xl text-primary">
                ◇
              </div>
              <h3 className="font-sans text-xl font-light tracking-wide mb-6 text-foreground">
                Partnership
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                We work closely with clients, architects, and constructors to bring 
                visionary retail concepts to life through collaborative excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                  <span className="text-muted-foreground text-lg font-light tracking-wide">
                    Workshop Image Placeholder
                  </span>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-xs tracking-[0.3em] uppercase text-primary mb-8" data-testid="text-expertise-label">
                Our Expertise
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-light mb-8 text-foreground" data-testid="text-expertise-title">
                From Concept to <span className="text-primary">Completion</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <div>
                    <h3 className="font-medium text-foreground mb-2">Design & Planning</h3>
                    <p className="text-muted-foreground">Comprehensive retail space design from initial concept through detailed technical drawings.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <div>
                    <h3 className="font-medium text-foreground mb-2">Manufacturing</h3>
                    <p className="text-muted-foreground">In-house production capabilities ensuring quality control and precise specifications.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                  <div>
                    <h3 className="font-medium text-foreground mb-2">Installation</h3>
                    <p className="text-muted-foreground">Expert project management and installation services across UK and Europe.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div data-testid="stat-years">
              <div className="text-4xl md:text-5xl font-serif font-light text-primary mb-2">15+</div>
              <p className="text-sm tracking-wide uppercase text-white/60">Years Experience</p>
            </div>
            <div data-testid="stat-projects">
              <div className="text-4xl md:text-5xl font-serif font-light text-primary mb-2">500+</div>
              <p className="text-sm tracking-wide uppercase text-white/60">Projects Completed</p>
            </div>
            <div data-testid="stat-brands">
              <div className="text-4xl md:text-5xl font-serif font-light text-primary mb-2">50+</div>
              <p className="text-sm tracking-wide uppercase text-white/60">Luxury Brands</p>
            </div>
            <div data-testid="stat-countries">
              <div className="text-4xl md:text-5xl font-serif font-light text-primary mb-2">12+</div>
              <p className="text-sm tracking-wide uppercase text-white/60">Countries Served</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 px-8 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-light mb-6 text-foreground" data-testid="text-about-cta-title">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get in touch to discuss how we can bring your retail vision to life with our expertise and passion for excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="px-12"
              onClick={() => console.log('Contact us clicked')}
              data-testid="button-contact-us"
            >
              Contact Us
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="px-12"
              onClick={() => console.log('Call us clicked')}
              data-testid="button-call-us"
            >
              Call 01455 289 213
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}