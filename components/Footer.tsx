import React from 'react';
import { Leaf, Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-950 text-white pt-20 pb-10 border-t border-primary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-6">
                <Leaf className="h-6 w-6 text-accent" />
                <span className="font-heading font-extrabold text-xl tracking-tight">DER WUNDERGARTEN</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Ihr kompetenter Partner für Garten- und Landschaftsbau in Detmold. Von der Planung über die Realisation bis hin zur Pflege.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-accent">Kontakt</h4>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent mt-1 shrink-0" />
                <span>Stoddartstraße 95<br/>32758 Detmold</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href="tel:0523265024" className="hover:text-white transition-colors">05232 / 65024</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href="mailto:der_wundergarten@hotmail.de" className="hover:text-white transition-colors">der_wundergarten@hotmail.de</a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-accent">Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-accent transition-colors">Startseite</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Leistungen</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Über Uns</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Kontakt</a></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-accent">Zeiten</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex justify-between">
                <span>Mo - Fr:</span>
                <span>08:00 - 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>Samstag:</span>
                <span>Nach Vereinbarung</span>
              </li>
              <li className="flex justify-between">
                <span>Sonntag:</span>
                <span>Geschlossen</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-900 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; 2026 Der Wundergarten. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Impressum</a>
            <a href="#" className="hover:text-white transition-colors">Datenschutz</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;