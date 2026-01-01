import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, Leaf, Clock, MapPin } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Startseite' },
    { id: 'services', label: 'Leistungen' },
    { id: 'philosophy', label: 'Über Uns' },
    { id: 'contact', label: 'Kontakt' },
  ];

  return (
    <div className="fixed w-full top-0 z-50 flex flex-col">
      {/* Top Bar - Dark Green - Hidden on Mobile Scroll */}
      <div className={`bg-primary-950 text-white text-sm py-2 px-4 transition-all duration-300 ${scrolled ? '-mt-10 md:mt-0' : 'block'}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-6">
             <a href="tel:0523265024" className="flex items-center gap-2 hover:text-accent transition-colors">
               <Phone className="w-4 h-4 text-accent" /> 05232 / 65024
             </a>
             <a href="mailto:der_wundergarten@hotmail.de" className="hidden md:flex items-center gap-2 hover:text-accent transition-colors">
               <Mail className="w-4 h-4 text-accent" /> der_wundergarten@hotmail.de
             </a>
          </div>
          <div className="hidden md:flex items-center gap-6 text-gray-300">
            <span className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent" /> Mo-Fr: 08:00 - 18:00
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent" /> Detmold & Umgebung
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`w-full transition-all duration-300 border-b ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="flex-shrink-0 flex items-center gap-2 group">
                <div className="bg-primary-900 p-2 rounded-2xl">
                   <Leaf className="h-6 w-6 text-white" />
                </div>
                <div className="flex flex-col">
                  <span className="font-heading font-extrabold text-xl md:text-2xl text-primary-950 tracking-tight">DER WUNDERGARTEN</span>
                  <span className="text-[10px] md:text-xs text-primary-700 tracking-[0.2em] font-bold uppercase">Garten- & Landschaftsbau</span>
                </div>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`px-4 py-2 text-sm font-bold uppercase tracking-wide transition-colors relative group rounded-full hover:bg-gray-50 ${
                    currentPage === link.id 
                      ? 'text-primary-700' 
                      : 'text-gray-600 hover:text-primary-700'
                  }`}
                >
                  {link.label}
                  {/* Small dot instead of underline for rounder feel */}
                  <span className={`absolute bottom-1 left-1/2 w-1.5 h-1.5 rounded-full bg-accent transform -translate-x-1/2 transition-transform duration-300 ${currentPage === link.id ? 'scale-100' : 'scale-0 group-hover:scale-100'}`}></span>
                </button>
              ))}
              <div className="ml-6">
                  <button 
                    onClick={() => onNavigate('contact')}
                    className="bg-accent hover:bg-accent-hover text-white px-8 py-3 rounded-full font-bold uppercase tracking-wider text-sm shadow-md transition-all transform hover:-translate-y-0.5"
                  >
                    Angebot anfordern
                  </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-xl text-primary-900 hover:bg-gray-100 focus:outline-none"
              >
                {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl rounded-b-3xl">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id);
                    setIsOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-3 rounded-xl text-base font-bold transition-colors ${
                     currentPage === link.id 
                        ? 'bg-primary-50 text-primary-900' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-primary-900'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-4 mt-4 border-t border-gray-100">
                 <button 
                    onClick={() => { onNavigate('contact'); setIsOpen(false); }}
                    className="w-full bg-accent text-white py-4 font-bold uppercase tracking-wider rounded-full"
                 >
                    Angebot anfordern
                 </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navigation;