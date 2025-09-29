import { useState, useEffect } from 'react';
import { Link } from 'wouter';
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
          <Link href="/" className="flex items-center gap-5 hover:opacity-80 transition-opacity duration-300" data-testid="nav-logo">
            <div className={`h-11 w-11 flex items-center justify-center transition-all duration-300 ${
              isScrolled ? 'bg-white' : 'bg-white'
            }`}>
              <img 
                src="/attached_assets/RH Logo_Black on White BG(1)_1759132952595.jpg" 
                alt="RETAILHOUSE Logo"
                className="h-10 w-10 object-contain"
              />
            </div>
            <span className={`font-sans text-xl font-light tracking-[0.5em] transition-colors duration-300 ${
              isScrolled ? 'text-foreground' : 'text-white'
            }`}>
              RETAILHOUSE
            </span>
          </Link>

          {/* Navigation Menu */}
          <div className="hidden md:flex items-center gap-12">
            <NavLink href="/about" data-testid="nav-about" isScrolled={isScrolled}>About</NavLink>
            <NavLink href="/projects" data-testid="nav-projects" isScrolled={isScrolled}>Projects</NavLink>
            <NavLink href="#services" data-testid="nav-services" isScrolled={isScrolled}>Services</NavLink>
            <NavLink href="#clients" data-testid="nav-clients" isScrolled={isScrolled}>Clients</NavLink>
            <Button 
              variant="outline" 
              className={`border-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 ${
                isScrolled ? 'text-foreground' : 'text-white border-white hover:bg-white hover:text-black'
              }`}
              data-testid="button-contact"
              onClick={() => window.location.href = '/contact'}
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

function NavLink({ href, children, isScrolled, ...props }: { href: string; children: React.ReactNode; isScrolled: boolean; [key: string]: any }) {
  return (
    <a 
      href={href}
      className={`text-sm font-light tracking-widest uppercase hover:text-primary transition-colors duration-300 relative group ${
        isScrolled ? 'text-foreground' : 'text-white'
      }`}
      {...props}
    >
      {children}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
    </a>
  );
}