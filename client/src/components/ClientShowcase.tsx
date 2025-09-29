export default function ClientShowcase() {
  //todo: remove mock functionality
  const luxuryClients = [
    { type: 'logo', src: '/attached_assets/Louis_Vuitton-Logo.wine_1759133579653.png', alt: 'Louis Vuitton', name: 'LOUIS VUITTON' },
    { type: 'logo', src: '/attached_assets/Dior_Logo.svg_1759133687224.png', alt: 'Dior', name: 'CHRISTIAN DIOR' },
    { type: 'logo', src: '/attached_assets/yves-saint-laurent-logo-vector_1759133562359.png', alt: 'Yves Saint Laurent', name: 'YVES SAINT LAURENT' },
    { type: 'logo', src: '/attached_assets/guerlain-logo-png-transparent_1759133562359.png', alt: 'Guerlain', name: 'GUERLAIN' },
    { type: 'text', name: 'GIVENCHY' },
    { type: 'text', name: 'BARE MINERALS' },
    { type: 'text', name: 'NARS' },
    { type: 'text', name: 'MAKE UP FOR EVER' },
    { type: 'text', name: 'SHISEIDO' },
    { type: 'text', name: 'SELFRIDGES' },
    { type: 'text', name: 'HARRODS' },
    { type: 'text', name: 'HARVEY NICHOLS' }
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
              onClick={() => console.log(`${client.name} clicked`)}
            >
              {client.type === 'logo' ? (
                <img 
                  src={client.src}
                  alt={client.alt}
                  className={`object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300 ${
                    client.alt === 'Dior' ? 'h-12 w-24' : 'h-16 w-32'
                  }`}
                  style={{ 
                    filter: 'brightness(0.7) contrast(1.2)',
                    mixBlendMode: 'multiply'
                  }}
                />
              ) : (
                <span className="font-sans text-sm md:text-base font-light tracking-[0.2em] text-foreground/70 group-hover:text-primary transition-colors duration-300 text-center">
                  {client.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}