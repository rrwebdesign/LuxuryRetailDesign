export default function ClientShowcase() {
  //todo: remove mock functionality
  const luxuryClients = [
    'LOUIS VUITTON',
    'CHRISTIAN DIOR', 
    'YVES SAINT LAURENT',
    'GUERLAIN',
    'GIVENCHY',
    'BARE MINERALS',
    'NARS',
    'MAKE UP FOR EVER',
    'SHISEIDO',
    'SELFRIDGES',
    'HARRODS',
    'HARVEY NICHOLS'
  ];

  return (
    <section className="py-24 px-8 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-4 text-foreground" data-testid="text-clients-title">
            Trusted by Luxury
          </h2>
          <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground" data-testid="text-clients-subtitle">
            Partners in Excellence
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-12">
          {luxuryClients.map((client, index) => (
            <div 
              key={index}
              className="flex items-center justify-center h-16 hover:scale-105 transition-transform duration-300 cursor-pointer group"
              data-testid={`client-logo-${index}`}
              onClick={() => console.log(`${client} clicked`)}
            >
              <span className="font-sans text-sm md:text-base font-light tracking-[0.2em] text-foreground/70 group-hover:text-primary transition-colors duration-300 text-center">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}