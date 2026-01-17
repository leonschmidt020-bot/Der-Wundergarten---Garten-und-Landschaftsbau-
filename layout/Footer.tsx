import React from 'react';
import { Leaf, Phone, Mail, MapPin } from 'lucide-react';
import { contactInfo, footerLinks } from '../data/general';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    if (onNavigate && id) {
      onNavigate(id);
    }
  };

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
                <span>{contactInfo.address.street}<br/>{contactInfo.address.zipCity}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <a href={`tel:${contactInfo.phoneClean}`} className="hover:text-white transition-colors">{contactInfo.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors">{contactInfo.email}</a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-accent">Links</h4>
            <ul className="space-y-2 text-gray-400">
              {footerLinks.quickLinks.map(link => (
                <li key={link.id}>
                  <a
                    href="#"
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className="hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-bold text-lg mb-6 uppercase tracking-wider text-accent">Zeiten</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex justify-between">
                <span>Mo - Fr:</span>
                <span>{contactInfo.hours.weekdays.replace('Mo - Fr: ', '')}</span>
              </li>
              <li className="flex justify-between">
                <span>Samstag:</span>
                <span>{contactInfo.hours.saturday}</span>
              </li>
              <li className="flex justify-between">
                <span>Sonntag:</span>
                <span>{contactInfo.hours.sunday}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-900 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>&copy; 2026 Der Wundergarten. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            {footerLinks.legal.map(link => (
              <a key={link.label} href={link.url} className="hover:text-white transition-colors">{link.label}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;