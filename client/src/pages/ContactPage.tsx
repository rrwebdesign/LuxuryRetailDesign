import { useState } from 'react';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: ''
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    toast({
      title: "Message Sent",
      description: "Thank you for your inquiry. We'll get back to you within 24 hours.",
    });
    // Reset form
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-8 bg-gradient-to-br from-black to-zinc-900">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="font-serif text-5xl md:text-7xl font-light text-white mb-6" data-testid="text-contact-title">
            Contact Us
          </h1>
          <p className="text-lg text-white/80 max-w-3xl mx-auto" data-testid="text-contact-subtitle">
            Ready to transform your retail space? Get in touch to discuss your project 
            and discover how we can bring your vision to life.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Information */}
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-primary mb-8" data-testid="text-contact-info-label">
                Get In Touch
              </p>
              <h2 className="font-serif text-4xl md:text-5xl font-light mb-8 text-foreground" data-testid="text-contact-info-title">
                Let's Create Something <span className="text-primary">Extraordinary</span>
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground mb-12">
                Whether you're planning a flagship store, department store concession, or multi-site 
                rollout, our team is ready to help you create exceptional retail experiences.
              </p>

              {/* Contact Details */}
              <div className="space-y-8">
                <div className="flex items-start gap-4" data-testid="contact-phone">
                  <div className="w-12 h-12 border border-primary flex items-center justify-center text-primary flex-shrink-0">
                    ◇
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-2">Phone</h3>
                    <p className="text-muted-foreground">01455 289 213</p>
                    <p className="text-sm text-muted-foreground">Monday - Friday, 9:00 AM - 6:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="contact-email">
                  <div className="w-12 h-12 border border-primary flex items-center justify-center text-primary flex-shrink-0">
                    ◆
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-2">Email</h3>
                    <p className="text-muted-foreground">info@retailhouse.co.uk</p>
                    <p className="text-sm text-muted-foreground">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="contact-location">
                  <div className="w-12 h-12 border border-primary flex items-center justify-center text-primary flex-shrink-0">
                    ◇
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground mb-2">Location</h3>
                    <p className="text-muted-foreground">Leicestershire, United Kingdom</p>
                    <p className="text-sm text-muted-foreground">Serving UK & Europe</p>
                  </div>
                </div>
              </div>

              {/* Services Overview */}
              <div className="mt-12 p-8 bg-muted rounded-lg">
                <h3 className="font-serif text-2xl font-light mb-6 text-foreground">Our Services</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span className="text-sm text-muted-foreground">Retail Design</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span className="text-sm text-muted-foreground">Shopfitting</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span className="text-sm text-muted-foreground">Project Management</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    <span className="text-sm text-muted-foreground">Brand Experience</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-card p-8 rounded-lg border border-card-border">
                <h3 className="font-serif text-3xl font-light mb-8 text-foreground" data-testid="text-contact-form-title">
                  Start Your Project
                </h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full"
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full"
                        data-testid="input-email"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                        Company
                      </label>
                      <Input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full"
                        data-testid="input-company"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full"
                        data-testid="input-phone"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      Subject *
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full"
                      data-testid="input-subject"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full resize-none"
                      placeholder="Tell us about your project, timeline, and requirements..."
                      data-testid="textarea-message"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg"
                    className="w-full"
                    data-testid="button-submit-form"
                  >
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-8 bg-muted">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-serif text-4xl font-light mb-12 text-foreground" data-testid="text-why-choose-title">
            Why Choose RETAILHOUSE?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="feature-experience">
              <div className="text-3xl font-serif font-light text-primary mb-4">15+</div>
              <h3 className="font-medium text-foreground mb-2">Years Experience</h3>
              <p className="text-sm text-muted-foreground">Proven track record with luxury brands</p>
            </div>
            <div className="text-center" data-testid="feature-turnkey">
              <div className="text-3xl font-serif font-light text-primary mb-4">360°</div>
              <h3 className="font-medium text-foreground mb-2">Turnkey Solutions</h3>
              <p className="text-sm text-muted-foreground">From design to installation</p>
            </div>
            <div className="text-center" data-testid="feature-support">
              <div className="text-3xl font-serif font-light text-primary mb-4">24h</div>
              <h3 className="font-medium text-foreground mb-2">Response Time</h3>
              <p className="text-sm text-muted-foreground">Quick turnaround on all inquiries</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}