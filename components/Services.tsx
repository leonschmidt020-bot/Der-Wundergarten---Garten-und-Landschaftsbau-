import React from 'react';
import { Shovel, Flower2, Hammer, Snowflake, Ruler, Trees, ArrowRight } from 'lucide-react';
import { ServiceItem } from '../types';
import RevealOnScroll from './RevealOnScroll';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

const services: ServiceItem[] = [
  {
    title: 'Gartenneugestaltung',
    description: 'Komplette Neuanlage Ihres Gartens nach individuellen Wünschen. Wir planen und realisieren Ihren Traumgarten von Grund auf.',
    icon: <Flower2 className="w-6 h-6 text-primary-950" />,
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851393/gjngt0698sfvl0mcw1qo.jpg'
  },
  {
    title: 'Gartenpflege',
    description: 'Fachgerechte Pflege privater und öffentlicher Grünflächen. Rasenmähen, Vertikutieren, Düngen und Unkrautentfernung.',
    icon: <Shovel className="w-6 h-6 text-primary-950" />,
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/sfzt1hi9wtl2uziwrlba.jpg'
  },
  {
    title: 'Pflasterarbeiten',
    description: 'Hochwertige Pflasterungen für Wege, Terrassen und Einfahrten. Wir verlegen Naturstein, Betonstein und Klinker fachgerecht.',
    icon: <Hammer className="w-6 h-6 text-primary-950" />,
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/fao0mc9zv1od0ft36wqb.jpg'
  },
  {
    title: 'Baum- & Pflanzenpflege',
    description: 'Schnitt, Pflege und Fällungen von Bäumen sowie Neupflanzungen. Unsere Experten sorgen für gesunde Pflanzen.',
    icon: <Trees className="w-6 h-6 text-primary-950" />,
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851393/b20lfmrtyawtkgdbdrgq.jpg'
  },
  {
    title: 'Zaun- & Teichbau',
    description: 'Konstruktion von Zäunen als Sichtschutz und Gestaltungselement, sowie Bau von idyllischen Gartenteichen.',
    icon: <Ruler className="w-6 h-6 text-primary-950" />,
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/enprvf0scztoxj2lvmad.jpg'
  },
  {
    title: 'Winterdienst',
    description: 'Zuverlässige Räumung und Streuung in der kalten Jahreszeit. Wir sorgen für Sicherheit auf Ihren Wegen und Zufahrten.',
    icon: <Snowflake className="w-6 h-6 text-primary-950" />,
    image: 'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851394/jylucoewjpunvvwuit38.jpg'
  },
];

const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white min-h-screen animate-fade-in pb-20 w-full overflow-x-hidden">
      {/* Services Header Image with Bottom Curve */}
      <div className="relative h-[300px] md:h-[500px] w-full bg-primary-950 overflow-hidden rounded-b-[4rem]">
        <img 
            src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766851395/tn5uyglhy3278te4sndw.jpg" 
            alt="Unsere Dienstleistungen" 
            className="w-full h-full object-cover opacity-50 animate-slow-zoom"
        />
        <div className="absolute inset-0 flex items-center justify-center">
             <div className="text-center px-4 animate-fade-up">
                <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs md:text-sm block mb-4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full inline-block">Kompetenz</span>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white font-heading">Leistungsspektrum</h1>
                <div className="w-16 h-1.5 bg-accent mx-auto mt-8 rounded-full"></div>
             </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <RevealOnScroll key={index} delay={index * 100} className="h-full">
                <div 
                className="group bg-white shadow-soft hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col h-full border border-gray-100 hover:border-accent rounded-[2.5rem] cursor-pointer" 
                onClick={() => onNavigate('contact')}
                >
                
                {/* Image Section - Rounded Top */}
                <div className="h-64 overflow-hidden relative border-b border-gray-100 rounded-t-[2.5rem]">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110" />
                    <div className="absolute top-0 right-0 bg-white p-5 border-l border-b border-gray-100 group-hover:bg-accent transition-colors duration-300 rounded-bl-3xl">
                        {React.cloneElement(service.icon as React.ReactElement, { className: "w-7 h-7 text-primary-950 group-hover:text-white transition-colors" })}
                    </div>
                </div>

                {/* Content Section */}
                <div className="p-10 flex-grow flex flex-col justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-primary-950 mb-3 font-heading group-hover:text-accent transition-colors">{service.title}</h3>
                        <p className="text-gray-600 leading-relaxed mb-6 text-sm font-light">{service.description}</p>
                    </div>
                    
                    <div className="flex items-center text-primary-950 font-bold text-xs uppercase tracking-widest group-hover:text-accent transition-colors cursor-pointer border-t border-gray-100 pt-4">
                        Anfragen <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
                </div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-20">
            <RevealOnScroll direction="up" delay={200}>
                <div className="bg-primary-50 p-10 md:p-16 text-center border-l-8 border-accent relative overflow-hidden rounded-r-[3rem] rounded-l-2xl">
                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h3 className="text-2xl md:text-3xl font-bold mb-4 font-heading text-primary-950">Individuelle Wünsche?</h3>
                        <p className="text-base md:text-lg text-gray-600 leading-relaxed mb-8 font-light">
                            Wir realisieren auch Projekte, die nicht in dieser Liste stehen. Sprechen Sie uns an.
                        </p>
                        <div 
                        onClick={() => onNavigate('contact')}
                        className="inline-block border-2 border-primary-950 text-primary-950 font-bold px-10 py-4 uppercase tracking-widest text-sm hover:bg-primary-950 hover:text-white transition-all hover:scale-105 cursor-pointer rounded-full"
                        >
                            Kontakt aufnehmen
                        </div>
                    </div>
                </div>
            </RevealOnScroll>
        </div>
      </div>
    </div>
  );
};

export default Services;