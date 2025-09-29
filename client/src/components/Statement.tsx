export default function Statement() {
  return (
    <section className="py-32 px-8 bg-background">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-accent mb-12" data-testid="text-statement-label">
          Our Philosophy
        </p>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-relaxed text-foreground" data-testid="text-statement-main">
          We create <span className="text-primary font-medium">luxury retail environments</span> that 
          elevate brand experiences and captivate the world's most discerning customers.
        </h2>
      </div>
    </section>
  );
}