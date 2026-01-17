import React from 'react';
import { CheckCircle } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll';
import { aboutHeader, aboutContent, aboutFeatures } from '../data/pages/about';

const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen animate-fade-in pb-20 w-full overflow-x-hidden">

      {/* Header with curve */}
      <div className="relative h-[300px] md:h-[500px] w-full overflow-hidden bg-primary-950 rounded-b-[4rem]">
         <img
            src={aboutHeader.backgroundImage}
            alt={aboutHeader.title}
            className="w-full h-full object-cover opacity-40 fixed-bg animate-slow-zoom"
         />
         <div className="absolute inset-0 flex items-center justify-center">
            <div className="max-w-7xl mx-auto px-4 w-full text-center animate-fade-up">
                <span className="text-accent font-bold tracking-[0.3em] uppercase text-xs md:text-sm block mb-4 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full inline-block">{aboutHeader.badge}</span>
                <h2 className="text-4xl md:text-6xl font-extrabold text-white font-heading">
                {aboutHeader.title}
                </h2>
            </div>
         </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 md:mt-32">
        <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-start">
          <div>
            <RevealOnScroll direction="up">
                <h3 className="text-3xl font-bold text-primary-950 mb-8 font-heading">
                {aboutContent.headline.line1}<br/>
                <span className="text-accent">{aboutContent.headline.highlight}</span>
                </h3>
            </RevealOnScroll>

            <div className="space-y-12 text-gray-600 mt-12">
              {aboutContent.steps.map((step, idx) => (
                <RevealOnScroll key={step.number} direction="left" delay={100 * (idx + 1)}>
                    <div className="flex gap-6 group">
                        <div className="flex-shrink-0 w-16 h-16 border-2 border-primary-100 bg-white group-hover:border-accent transition-colors duration-300 flex items-center justify-center text-primary-950 font-bold text-2xl font-heading shadow-sm rounded-full transform group-hover:scale-110 transition-transform">{step.number}</div>
                        <div>
                            <h4 className="text-xl font-bold text-primary-950 mb-2 font-heading">{step.title}</h4>
                            <p className="text-base leading-relaxed font-light">
                            {step.text}
                            </p>
                        </div>
                    </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          <div className="mt-16 lg:mt-0 relative">
             {/* Large Image - Rounded */}
             <RevealOnScroll direction="right" delay={200}>
                <div className="relative shadow-2xl rounded-[3rem] group">
                    <img
                        src={aboutContent.image}
                        alt="Professionelle Gartenplanung"
                        className="w-full h-auto object-cover rounded-[3rem] transition-transform duration-700 group-hover:scale-[1.02]"
                    />
                    <div className="absolute -bottom-6 -left-6 bg-white p-10 border-l-4 border-accent shadow-lg max-w-xs rounded-r-3xl rounded-bl-3xl animate-float">
                        <p className="text-primary-950 text-lg font-bold italic font-heading">{aboutContent.quote}</p>
                    </div>
                </div>
             </RevealOnScroll>

             {/* Feature List */}
             <div className="mt-20">
                  <RevealOnScroll direction="up" delay={400}>
                      <h4 className="font-bold text-sm uppercase tracking-widest text-gray-500 mb-6 border-b border-gray-200 pb-2">{aboutFeatures.title}</h4>
                  </RevealOnScroll>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                    {aboutFeatures.list.map((feature, idx) => (
                      <RevealOnScroll key={feature} delay={500 + (idx * 50)} direction="up">
                        <li className="flex items-center text-primary-950 font-medium text-sm">
                            <span className="w-2 h-2 bg-accent mr-3 rounded-full"></span>
                            <span>{feature}</span>
                        </li>
                      </RevealOnScroll>
                    ))}
                  </ul>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;