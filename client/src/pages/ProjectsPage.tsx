import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';

export default function ProjectsPage() {
  //todo: remove mock functionality
  const projects = [
    {
      id: 1,
      title: 'Bare Minerals Flagship',
      category: 'Beauty Retail',
      client: 'Bare Minerals',
      year: '2023',
      location: 'Department Store',
      description: 'Premium beauty counter design with integrated digital displays and luxurious material palette. This project showcased our expertise in creating immersive brand experiences that drive customer engagement.',
      features: [
        'Custom LED lighting system',
        'Interactive digital displays',
        'Premium material selection',
        'Integrated storage solutions'
      ],
      image: '/attached_assets/IMG_4418_1759131525470.JPG'
    },
    {
      id: 2,
      title: 'NARS Concession',
      category: 'Department Store',
      client: 'NARS Cosmetics',
      year: '2023',
      location: 'Selfridges',
      description: 'Bold black and pink aesthetic with custom lighting design and interactive beauty stations. The design perfectly captures the brand\'s edgy and sophisticated personality.',
      features: [
        'Signature brand colors',
        'Professional makeup stations',
        'Custom display fixtures',
        'Theatrical lighting design'
      ],
      image: '/attached_assets/Bradley_150508_3539_1759131525471.JPG'
    },
    {
      id: 3,
      title: 'YSL Beauty Counter',
      category: 'Luxury Retail',
      client: 'Yves Saint Laurent',
      year: '2022',
      location: 'Harrods',
      description: 'Sophisticated design featuring gold accents and premium display systems for luxury cosmetics. Every detail reflects the maison\'s commitment to elegance and luxury.',
      features: [
        'Gold accent detailing',
        'Luxury display systems',
        'Premium finishes',
        'Bespoke storage solutions'
      ],
      image: '/attached_assets/IMG_1250(1)_1759131525471.JPG'
    },
    {
      id: 4,
      title: 'Make Up For Ever Store',
      category: 'Flagship Experience',
      client: 'Make Up For Ever',
      year: '2023',
      location: 'Standalone Store',
      description: 'Professional makeup artistry space with theatrical lighting and innovative product presentation. Designed to inspire creativity and showcase professional techniques.',
      features: [
        'Professional artistry stations',
        'Innovative product displays',
        'Theatrical lighting',
        'Interactive demonstration areas'
      ],
      image: '/attached_assets/IMG_5594(1)_1759131525471.JPG'
    },
    {
      id: 5,
      title: 'Luxury Department Store',
      category: 'Multi-Brand Concept',
      client: 'Department Store Chain',
      year: '2022',
      location: 'Multiple Locations',
      description: 'Comprehensive beauty hall design integrating multiple luxury brands in cohesive environment. A masterclass in creating harmony between diverse brand identities.',
      features: [
        'Multi-brand integration',
        'Cohesive design language',
        'Flexible display systems',
        'Premium circulation flows'
      ],
      image: '/attached_assets/Bradley_150508_3516(1)_1759131525471.JPG'
    },
    {
      id: 6,
      title: 'Beauty Concession Design',
      category: 'Retail Innovation',
      client: 'Various Brands',
      year: '2023',
      location: 'Harvey Nichols',
      description: 'Modular design system allowing for flexible brand presentations within premium retail spaces. Innovation meets luxury in this adaptable concept.',
      features: [
        'Modular design system',
        'Flexible configurations',
        'Premium materials',
        'Efficient space utilization'
      ],
      image: '/attached_assets/IMG_1251(1)_1759131525471.JPG'
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Beauty Retail', 'Department Store', 'Luxury Retail', 'Flagship Experience', 'Multi-Brand Concept', 'Retail Innovation'];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-8 bg-gradient-to-br from-black to-zinc-900">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-light text-white mb-6" data-testid="text-projects-title">
            Our Projects
          </h1>
          <p className="text-lg text-white/80 max-w-3xl mx-auto" data-testid="text-projects-subtitle">
            Discover our portfolio of luxury retail design projects, each crafted with precision 
            and passion to create extraordinary brand experiences.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 px-8 bg-background border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="text-sm tracking-wide"
                data-testid={`filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group" data-testid={`project-detail-${project.id}`}>
                {/* Project Image */}
                <div className="relative overflow-hidden aspect-[4/3] mb-8">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    data-testid={`img-project-detail-${project.id}`}
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                </div>

                {/* Project Details */}
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-4 mb-2">
                      <span className="text-xs tracking-[0.2em] uppercase text-primary" data-testid={`text-project-category-${project.id}`}>
                        {project.category}
                      </span>
                      <span className="text-xs text-muted-foreground" data-testid={`text-project-year-${project.id}`}>
                        {project.year}
                      </span>
                    </div>
                    <h2 className="font-serif text-3xl font-light mb-2" data-testid={`text-project-detail-title-${project.id}`}>
                      {project.title}
                    </h2>
                    <p className="text-sm text-muted-foreground mb-4" data-testid={`text-project-client-${project.id}`}>
                      Client: {project.client} • Location: {project.location}
                    </p>
                  </div>

                  <p className="text-foreground leading-relaxed" data-testid={`text-project-detail-description-${project.id}`}>
                    {project.description}
                  </p>

                  <div>
                    <h3 className="text-sm font-medium tracking-wide uppercase mb-3 text-foreground">
                      Key Features
                    </h3>
                    <ul className="space-y-2">
                      {project.features.map((feature, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-center gap-3">
                          <span className="w-1 h-1 bg-primary rounded-full"></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    variant="outline" 
                    className="mt-6"
                    onClick={() => console.log(`View details for ${project.title}`)}
                    data-testid={`button-project-details-${project.id}`}
                  >
                    View Full Case Study
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-light mb-6 text-foreground" data-testid="text-projects-cta-title">
            Ready to Create Your Next Project?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how we can bring your brand vision to life with exceptional retail design.
          </p>
          <Button 
            size="lg"
            className="px-12"
            onClick={() => console.log('Start project clicked')}
            data-testid="button-start-project"
          >
            Start Your Project
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}