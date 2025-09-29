export default function Footer() {
  return (
    <footer className="bg-black text-white py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-5 mb-6">
              <div className="h-11 w-11 bg-white flex items-center justify-center">
                <img 
                  src="/attached_assets/RH Logo_Black on White BG(1)_1759132952595.jpg" 
                  alt="RETAILHOUSE Logo"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <span className="font-sans text-xl font-light tracking-[0.5em]">
                RETAILHOUSE
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/60 max-w-md" data-testid="text-footer-description">
              Based in Leicestershire, we design, manufacture and install projects throughout UK and into Europe. 
              Supporting both the public and private sector, RHS successfully deliver on single or multi-site projects.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-primary mb-6" data-testid="text-footer-services-title">
              Services
            </h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/60 hover:text-primary transition-colors text-sm" data-testid="link-retail-design">Retail Design</a></li>
              <li><a href="#" className="text-white/60 hover:text-primary transition-colors text-sm" data-testid="link-shopfitting">Shopfitting</a></li>
              <li><a href="#" className="text-white/60 hover:text-primary transition-colors text-sm" data-testid="link-brand-experience">Brand Experience</a></li>
              <li><a href="#" className="text-white/60 hover:text-primary transition-colors text-sm" data-testid="link-project-management">Project Management</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-primary mb-6" data-testid="text-footer-contact-title">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="text-white/60 text-sm" data-testid="text-footer-phone">01455 289 213</li>
              <li><a href="mailto:info@retailhouse.co.uk" className="text-white/60 hover:text-primary transition-colors text-sm" data-testid="link-email">info@retailhouse.co.uk</a></li>
              <li className="text-white/60 text-sm" data-testid="text-footer-location">Leicestershire, UK</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40" data-testid="text-footer-copyright">
            © 2025 RETAILHOUSE. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs text-white/40 hover:text-primary transition-colors" data-testid="link-privacy">Privacy Policy</a>
            <a href="#" className="text-xs text-white/40 hover:text-primary transition-colors" data-testid="link-terms">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}