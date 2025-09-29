import { useState } from 'react';

export default function ProjectGallery() {
  //todo: remove mock functionality
  const projects = [
    {
      id: 1,
      title: 'Bare Minerals Flagship',
      category: 'Beauty Retail',
      description: 'Premium beauty counter design with integrated digital displays and luxurious material palette.',
      image: '/attached_assets/IMG_4418_1759131525470.JPG'
    },
    {
      id: 2,
      title: 'NARS Concession',
      category: 'Department Store',
      description: 'Bold black and pink aesthetic with custom lighting design and interactive beauty stations.',
      image: '/attached_assets/Bradley_150508_3539_1759131525471.JPG'
    },
    {
      id: 3,
      title: 'YSL Beauty Counter',
      category: 'Luxury Retail',
      description: 'Sophisticated design featuring gold accents and premium display systems for luxury cosmetics.',
      image: '/attached_assets/IMG_1250(1)_1759131525471.JPG'
    },
    {
      id: 4,
      title: 'Make Up For Ever Store',
      category: 'Flagship Experience',
      description: 'Professional makeup artistry space with theatrical lighting and innovative product presentation.',
      image: '/attached_assets/IMG_5594(1)_1759131525471.JPG'
    },
    {
      id: 5,
      title: 'Luxury Department Store',
      category: 'Multi-Brand Concept',
      description: 'Comprehensive beauty hall design integrating multiple luxury brands in cohesive environment.',
      image: '/attached_assets/Bradley_150508_3516(1)_1759131525471.JPG'
    },
    {
      id: 6,
      title: 'Beauty Concession Design',
      category: 'Retail Innovation',
      description: 'Modular design system allowing for flexible brand presentations within premium retail spaces.',
      image: '/attached_assets/IMG_1251(1)_1759131525471.JPG'
    }
  ];

  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-4" data-testid="text-gallery-title">
            Our Portfolio
          </h2>
          <p className="text-sm tracking-[0.2em] uppercase text-primary" data-testid="text-gallery-subtitle">
            Luxury Retail Excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="relative aspect-[4/3] group cursor-pointer overflow-hidden"
              data-testid={`project-card-${project.id}`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => console.log(`Project ${project.title} clicked`)}
            >
              {/* Project Image */}
              <img 
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onLoad={() => console.log(`Image loaded: ${project.image}`)}
                onError={() => console.log(`Image failed: ${project.image}`)}
                data-testid={`img-project-${project.id}`}
              />
              
              {/* Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-500 ${
                hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
              }`}>
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="font-serif text-2xl font-light text-white mb-2" data-testid={`text-project-title-${project.id}`}>
                    {project.title}
                  </h3>
                  <p className="text-xs tracking-[0.2em] uppercase text-primary mb-3" data-testid={`text-project-category-${project.id}`}>
                    {project.category}
                  </p>
                  <p className="text-sm text-white/80 leading-relaxed max-w-xs" data-testid={`text-project-description-${project.id}`}>
                    {project.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}