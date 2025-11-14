import { useEffect, useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => false);

  useEffect(() => {
    // initialize theme from localStorage or system preference
    try {
      const stored = localStorage.getItem('theme');
      if (stored === 'dark') {
        document.documentElement.classList.add('dark');
        setIsDark(true);
      } else if (stored === 'light') {
        document.documentElement.classList.remove('dark');
        setIsDark(false);
      } else {
        // no preference saved — follow system
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
          document.documentElement.classList.add('dark');
          setIsDark(true);
        }
      }
    } catch (e) {
      // ignore (e.g., SSR or localStorage disabled)
    }
  }, []);

  const toggleTheme = () => {
    try {
      if (document.documentElement.classList.toggle('dark')) {
        localStorage.setItem('theme', 'dark');
        setIsDark(true);
      } else {
        localStorage.setItem('theme', 'light');
        setIsDark(false);
      }
    } catch (e) {
      // ignore
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white dark:bg-secondary/95 backdrop-blur-sm shadow-lg z-50 border-b border-primary/20">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {/* <div className="bg-primary p-2 rounded-lg shadow-lg shadow-primary/50 animate-pulse-slow">
              <MapPin className="w-6 h-6 text-dark" />
            </div> */}
            <span className="text-2xl font-bold text-primary flex items-center">
              <img src={logo} alt="RideMap logo" className="h-10 w-[80px] mr-3 rounded-md" />
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button onClick={() => scrollToSection('home')} className="text-gray-800 dark:text-gray-300 hover:text-primary transition-all duration-300 font-medium hover:scale-110">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-800 dark:text-gray-300 hover:text-primary transition-all duration-300 font-medium hover:scale-110">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-800 dark:text-gray-300 hover:text-primary transition-all duration-300 font-medium hover:scale-110">
              Services
            </button>
            <button onClick={() => scrollToSection('features')} className="text-gray-800 dark:text-gray-300 hover:text-primary transition-all duration-300 font-medium hover:scale-110">
              Features
            </button>
            <button onClick={() => scrollToSection('pricing')} className="text-gray-800 dark:text-gray-300 hover:text-primary transition-all duration-300 font-medium hover:scale-110">
              Pricing
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-800 dark:text-gray-300 hover:text-primary transition-all duration-300 font-medium hover:scale-110">
              Contact
            </button>
            <button className="bg-primary text-dark px-6 py-2 rounded-lg hover:bg-primary-dark transition-all duration-300 font-bold shadow-lg shadow-primary/50 hover:shadow-primary/70 hover:scale-105">
              Get Started
            </button>
           
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} aria-label="Toggle theme" className="hidden md:inline p-2 rounded-md hover:bg-primary/10">
              {isDark ? <Sun className="w-5 h-5 text-yellow-300" /> : <Moon className="w-5 h-5 text-secondary" />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-primary"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4">
            <button onClick={() => scrollToSection('home')} className="block text-gray-800 dark:text-gray-300 hover:text-primary">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="block text-gray-800 dark:text-gray-300 hover:text-primary">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="block text-gray-800 dark:text-gray-300 hover:text-primary">
              Services
            </button>
            <button onClick={() => scrollToSection('features')} className="block text-gray-800 dark:text-gray-300 hover:text-primary">
              Features
            </button>
            <button onClick={() => scrollToSection('pricing')} className="block text-gray-800 dark:text-gray-300 hover:text-primary">
              Pricing
            </button>
            <button onClick={() => scrollToSection('contact')} className="block text-gray-800 dark:text-gray-300 hover:text-primary">
              Contact
            </button>
            <button className="bg-primary text-dark px-6 py-2 rounded-lg hover:bg-primary-dark w-full font-bold">
              Get Started
            </button>
            <div className="flex items-center justify-center">
              <button onClick={toggleTheme} aria-label="Toggle theme" className="mt-3 p-2 rounded-md bg-transparent hover:bg-primary/10">
                {isDark ? <Sun className="w-5 h-5 text-yellow-300" /> : <Moon className="w-5 h-5 text-secondary" />}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
