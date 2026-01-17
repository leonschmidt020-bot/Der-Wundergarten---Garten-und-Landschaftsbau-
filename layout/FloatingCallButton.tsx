import React from 'react';
import { Phone } from 'lucide-react';
import { contactInfo } from '../data/general';

const FloatingCallButton: React.FC = () => {
  return (
    <a
      href={`tel:${contactInfo.phoneClean}`}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-primary-950 hover:bg-primary-900 text-white p-4 rounded-full shadow-2xl transition-transform hover:scale-105 group border-2 border-primary-800"
      aria-label="Sofort anrufen"
    >
      <span className="hidden md:block font-bold pr-2 border-r border-primary-800">
        Sofort anrufen
      </span>
      <div className="relative">
        <Phone className="w-6 h-6 animate-pulse" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
        </span>
      </div>
    </a>
  );
};

export default FloatingCallButton;