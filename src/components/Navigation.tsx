import { useState } from 'react';
import { Menu, X, ShoppingCart } from 'lucide-react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
        <div className="flex items-center space-x-2">
        <div className="w-15 h-15 rounded-full bg-gradient-to-br from-[var(--color-saffron)] to-[var(--color-gold)] flex items-center justify-center overflow-hidden">
          <img 
            src="kamdhenuGIrGaushalaLogo.png"  // <-- put your image path here
            alt="Cow Logo" 
            className="w-8 h-8 object-contain"
          />
        </div>
        
        <span className="text-[var(--color-saffron)] font-semibold">
          Kamdhenu Gir Gaushala
        </span>
      </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {['products', 'about', 'mission', 'gallery', 'testimonials', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-gray-700 hover:text-[var(--color-saffron)] transition-colors capitalize"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Cart and Mobile menu */}
          
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4">
            {['products', 'about', 'mission', 'gallery', 'testimonials', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-[var(--color-light-saffron)] hover:text-[var(--color-saffron)] transition-colors capitalize"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}