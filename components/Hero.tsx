import React from 'react';
import { ArrowDown } from 'lucide-react';
import OpeningStatus from './OpeningStatus';

interface HeroProps {
  onNavigate: (page: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative bg-primary-950 h-screen min-h-[600px] flex items-center overflow-hidden w-full">
      {/* Background Image with Overlay and Animation */}
      <div className="absolute inset-0 z-0">
        <img
          className="w-full h-full object-cover opacity-60 animate-slow-zoom"
          src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851395/s1mg3irzulrkpfsmyemw.jpg" 
          alt="Exklusiver Gartenbau Detmold"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-10 md:pt-20">
        <div className="max-w-4xl">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-6 animate-fade-up">
              <span className="inline-block py-2 px-6 border border-white/30 text-white text-[10px] md:text-sm uppercase tracking-[0.3em] font-bold backdrop-blur-sm bg-white/5 rounded-full">
                 Garten & Landschaftsbau Detmold
              </span>
              <OpeningStatus />
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-extrabold text-white leading-tight mb-6 md:mb-8 drop-shadow-lg animate-fade-up delay-200">
            NATUR.<br/>
            DESIGN.<br/>
            <span className="text-accent">LEIDENSCHAFT.</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-gray-200 mb-8 md:mb-12 font-light max-w-2xl border-l-4 border-accent pl-8 bg-black/20 backdrop-blur-sm py-6 pr-6 rounded-r-3xl animate-slide-in-left delay-300">
            Wir realisieren Ihre Gartenträume mit höchster Präzision und Kreativität. Ihr Experte für anspruchsvolle Außenanlagen.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 animate-fade-up delay-500">
            <button
              onClick={() => onNavigate('contact')}
              className="bg-accent hover:bg-accent-hover text-white px-10 md:px-12 py-4 md:py-5 text-base md:text-lg font-bold uppercase tracking-wider transition-all shadow-lg transform hover:-translate-y-1 hover:shadow-accent/30 rounded-full hover:scale-105 duration-300"
            >
              Kostenloses Angebot
            </button>
            <button
              onClick={() => onNavigate('services')}
              className="border-2 border-white text-white px-10 md:px-12 py-4 md:py-5 text-base md:text-lg font-bold uppercase tracking-wider hover:bg-white hover:text-primary-950 transition-all backdrop-blur-sm rounded-full hover:scale-105 duration-300"
            >
              Unsere Leistungen
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 animate-bounce hidden md:block opacity-50">
        <ArrowDown className="w-8 h-8 text-white" />
      </div>
    </div>
  );
};

export default Hero;