import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  // Simulate scroll effect //todo: remove mock functionality
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm border-b border-primary/20' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-8 py-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-5" data-testid="nav-logo">
            <div className="h-11 w-11 bg-foreground flex items-center justify-center text-white font-serif font-bold text-xl">
              RH
            </div>
            <span className="font-sans text-xl font-light tracking-[0.5em] text-foreground">
              RETAILHOUSE
            </span>
          </div>

          {/* Navigation Menu */}
          <div className="hidden md:flex items-center gap-12">
            <NavLink href="#about" data-testid="nav-about">About</NavLink>
            <NavLink href="#projects" data-testid="nav-projects">Projects</NavLink>
            <NavLink href="#services" data-testid="nav-services">Services</NavLink>
            <NavLink href="#clients" data-testid="nav-clients">Clients</NavLink>
            <Button 
              variant="outline" 
              className="border-primary text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              data-testid="button-contact"
            >
              Contact
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button 
            variant="ghost" 
            size="icon"
            className="md:hidden"
            data-testid="button-mobile-menu"
            onClick={() => console.log('Mobile menu toggled')}
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className="w-full h-0.5 bg-current"></span>
              <span className="w-full h-0.5 bg-current"></span>
              <span className="w-full h-0.5 bg-current"></span>
            </div>
          </Button>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: any }) {
  return (
    <a 
      href={href}
      className="text-sm font-light tracking-widest uppercase text-foreground hover:text-primary transition-colors duration-300 relative group"
      {...props}
    >
      {children}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
    </a>
  );
}