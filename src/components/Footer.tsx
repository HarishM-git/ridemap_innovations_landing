import { MapPin, Facebook, Instagram, Linkedin, Twitter, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-white dark:bg-dark border-t border-primary/20 text-gray-800 dark:text-gray-300">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-primary p-2 rounded-lg shadow-lg shadow-primary/50">
                <MapPin className="w-6 h-6 text-dark" />
              </div>
              <span className="text-2xl font-bold text-primary">Inovations</span>
            </div>
            <p className="text-gray-800 dark:text-gray-400 mb-6 leading-relaxed">
              India's smart vehicle tracking and fleet management company. Track. Monitor. Move Smart.
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-gray-100 dark:bg-secondary-light p-2 rounded-lg hover:bg-primary hover:text-dark transition-all border border-primary/20 hover:border-primary hover:scale-110 duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-100 dark:bg-secondary-light p-2 rounded-lg hover:bg-primary hover:text-dark transition-all border border-primary/20 hover:border-primary hover:scale-110 duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-100 dark:bg-secondary-light p-2 rounded-lg hover:bg-primary hover:text-dark transition-all border border-primary/20 hover:border-primary hover:scale-110 duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="bg-gray-100 dark:bg-secondary-light p-2 rounded-lg hover:bg-primary hover:text-dark transition-all border border-primary/20 hover:border-primary hover:scale-110 duration-300">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-dark dark:text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection('home')} className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('features')} className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Features
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('pricing')} className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Pricing
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-dark dark:text-white font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  College Bus Tracking
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Fleet Management
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Personal Vehicle Tracking
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Custom Alerts
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  Hardware Integration
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block">
                  API Access
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-dark dark:text-white font-bold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span className="text-sm">
                  Plot No: A-45/2<br />
                  Madurai Automobile Co-operative<br />
                  Industrial Estate, Kappalur<br />
                  Madurai - 625008, Tamil Nadu
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:jaijat07@gmail.com" className="text-sm hover:text-primary transition-colors">
                  jaijat07@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <div className="text-sm">
                  <a href="tel:+919600914308" className="block hover:text-primary transition-colors">
                    +91-9600914308
                  </a>
                  <a href="tel:04522489098" className="block hover:text-primary transition-colors">
                    0452-2489098
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-800 dark:text-gray-400 text-sm">
              Copyright &copy; 2025 Inovations. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Refund Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
