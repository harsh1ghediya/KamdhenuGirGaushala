import { useState } from "react";
import { Menu, X } from "lucide-react";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    "products",
    "about",
    "mission",
    "gallery",
    "testimonials",
    "contact",
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-saffron)] to-[var(--color-gold)] flex items-center justify-center overflow-hidden">
              <img
                src="/kamdhenuGIrGaushalaLogo.png"
                alt="Logo"
                className="w-7 h-7 object-contain"
              />
            </div>
            <span className="font-semibold text-[var(--color-saffron)] text-sm sm:text-base">
              Kamdhenu Gir Gaushala
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-gray-700 hover:text-[var(--color-saffron)] transition capitalize text-sm"
              >
                {item}
              </button>
            ))}
            
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow">
          <div className="flex flex-col px-4 py-3 gap-2">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-left py-2 px-2 rounded text-gray-700 hover:bg-[var(--color-light-saffron)] hover:text-[var(--color-saffron)] transition capitalize"
              >
                {item}
              </button>
            ))}

           
          </div>
        </div>
      )}
    </nav>
  );
}
