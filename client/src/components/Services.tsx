export default function Services() {
  //todo: remove mock functionality
  const services = [
    {
      icon: '◇',
      title: 'Retail Design',
      description: 'Comprehensive retail space design from concept to completion, creating immersive brand experiences that drive customer engagement and sales.'
    },
    {
      icon: '◆',
      title: 'Shopfitting',
      description: 'Expert installation and fit-out services ensuring every detail meets luxury standards with precision craftsmanship and attention to detail.'
    },
    {
      icon: '◇',
      title: 'Brand Experience',
      description: 'Strategic brand environment design that communicates brand values and creates emotional connections with discerning luxury customers.'
    }
  ];

  return (
    <section className="py-32 px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-4 text-foreground" data-testid="text-services-title">
            Our Expertise
          </h2>
          <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground" data-testid="text-services-subtitle">
            Comprehensive Solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="text-center group hover:scale-105 transition-transform duration-300"
              data-testid={`service-item-${index}`}
            >
              <div className="w-20 h-20 mx-auto mb-8 border border-primary flex items-center justify-center text-3xl text-primary group-hover:bg-primary group-hover:text-background transition-all duration-300">
                {service.icon}
              </div>
              <h3 className="font-sans text-xl font-light tracking-wide mb-6 text-foreground" data-testid={`text-service-title-${index}`}>
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground max-w-sm mx-auto" data-testid={`text-service-description-${index}`}>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}