import React from 'react';
import { Star, Heart, Award, Quote, Camera, Clock, Users, Store, Sun, Hammer, ChefHat, Wheat, Beef } from 'lucide-react';
import { motion } from 'framer-motion';

export const About: React.FC = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative px-6 py-20 mb-12 text-center overflow-hidden">
        {/* REMOVED 'y: 30' to ensure stability */}
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 max-w-4xl mx-auto"
        >
            <div className="inline-flex items-center gap-2 bg-white text-dark-900 px-5 py-2 rounded-lg border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] font-marker text-lg uppercase mb-8 transform -rotate-1">
                Seit 1976 in Detmold
            </div>
            <h1 className="font-marker text-5xl md:text-7xl text-dark-900 mb-6 leading-tight">
                Tradition & <br/> <span className="text-sunflower text-comic-stroke">Leidenschaft</span>
            </h1>
            <p className="text-xl md:text-2xl text-dark-900 max-w-2xl mx-auto leading-relaxed font-bold">
                Vom kleinen Wagen zum Kult-Imbiss. <br/>Eine Geschichte über Qualität, Freundlichkeit und echtes Handwerk.
            </p>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mb-32">

        {/* TIMELINE SECTION */}
        <section className="relative py-12">
            {/* Center Line Container */}
            <div className="absolute left-[24px] md:left-1/2 transform md:-translate-x-1/2 top-12 bottom-0 flex justify-center h-full z-0">
                <div className="w-[4px] bg-dark-900 h-full rounded-full"></div>
            </div>

            <div className="flex flex-col gap-24 relative z-10">
                {[
                    {
                        year: '1976',
                        title: 'Der Anfang',
                        desc: 'Eröffnung des Plantagen-Grills als "Zweitbetrieb" des Restaurants Plantagen Eck. Alles begann ganz klein.',
                        icon: Store,
                    },
                    {
                        year: '1984',
                        title: 'OpenAir Grill',
                        desc: 'Errichtung des "OpenAir Grill". Die gemütlichen Gartenplätze wurden schnell zum Treffpunkt im Sommer.',
                        icon: Sun,
                    },
                    {
                        year: '1999',
                        title: 'Der Neubau',
                        desc: 'Eröffnung des neuen, modernen Grills, wie Sie ihn heute kennen. Mehr Platz, moderne Küche, gleicher Geschmack.',
                        icon: Hammer,
                    },
                    {
                        year: '2016',
                        title: 'Generationswechsel',
                        desc: 'Übergabe von Familie Sundermann an Axel Reckziegel am 1. Mai. Tradition bewahren, Zukunft gestalten.',
                        icon: ChefHat,
                    }
                ].map((item, i) => (
                    <div
                        key={item.year}
                        className={`flex flex-col md:flex-row gap-8 md:gap-0 ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
                    >
                        {/* Content Card Side */}
                        <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-16">
                             <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.6 }}
                                className="bg-white p-8 md:p-10 rounded-[2rem] border-2 border-dark-900 shadow-[6px_6px_0px_#1a1a1a] relative group hover:-translate-y-1 transition-transform overflow-hidden"
                             >
                                 {/* Standard Icon Background */}
                                 <item.icon className="absolute -bottom-6 -right-6 w-32 h-32 md:w-40 md:h-40 text-gold-100 opacity-20 transform rotate-12 z-0" />

                                 <div className="relative z-10">
                                    <div className="inline-block px-4 py-1 bg-sunflower rounded-lg border-2 border-dark-900 text-dark-900 font-marker text-xl mb-4 transform -rotate-2 shadow-[2px_2px_0px_#1a1a1a]">
                                        {item.year}
                                    </div>
                                    <h3 className="font-marker uppercase text-2xl md:text-3xl text-dark-900 mb-3 break-words hyphens-auto">{item.title}</h3>
                                    <p className="text-dark-900 leading-relaxed font-bold">{item.desc}</p>
                                 </div>
                             </motion.div>
                        </div>

                        {/* Center Dot */}
                        <div className="absolute left-[24px] md:left-1/2 transform -translate-x-1/2 flex items-start pt-10 md:pt-10 md:static md:w-0 md:justify-center">
                            <div
                                className="w-12 h-12 bg-sunflower rounded-full border-2 border-dark-900 flex items-center justify-center relative z-20 shrink-0 shadow-[2px_2px_0px_#1a1a1a]"
                            >
                                <item.icon size={20} className="text-dark-900" />
                            </div>
                        </div>

                        {/* Empty Space for alignment on desktop */}
                        <div className="hidden md:block md:w-1/2"></div>
                    </div>
                ))}
            </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-12">
             <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 text-dark-900 font-marker uppercase text-lg mb-4 bg-white px-4 py-1 border-2 border-dark-900 rounded-lg shadow-[3px_3px_0px_#1a1a1a]">
                    <Camera size={18} /> Einblicke
                </div>
                <h2 className="font-marker text-5xl text-dark-900 mb-4 text-comic-stroke-white">Atmosphäre</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[500px]">
                {/* BILD 1: FAMILIE DRAUSSEN (Gross) */}
                <div className="col-span-2 row-span-2 rounded-[2rem] overflow-hidden relative group border-2 border-dark-900 shadow-[6px_6px_0px_#1a1a1a]">
                    <img
                        src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766064927/smuyuadxu49zbavvzwst.jpg"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        alt="Familie beim Essen"
                        loading="lazy"
                        decoding="async"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                        <span className="text-sunflower font-marker text-2xl text-comic-stroke">Gemeinsam genießen</span>
                    </div>
                </div>

                {/* BILD 2: COCA COLA */}
                <div className="rounded-[1.5rem] overflow-hidden relative group border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a]">
                     <img
                        src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766064927/yc194r87lisugmhuvx33.jpg"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        alt="Erfrischende Getränke"
                        loading="lazy"
                        decoding="async"
                    />
                </div>

                {/* BILD 3: INNENRAUM / MENSCHEN */}
                <div className="rounded-[1.5rem] overflow-hidden relative group border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a]">
                     <img
                        src="https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766064927/eosmru08znq3pecby5cw.jpg"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        alt="Gemütlich drinnen sitzen"
                        loading="lazy"
                        decoding="async"
                    />
                </div>

                <div className="col-span-2 rounded-[2rem] overflow-hidden relative group bg-sunflower flex items-center justify-center border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a]">
                     <div className="text-center p-6">
                         <Star size={40} className="text-dark-900 mx-auto mb-2" />
                         <div className="font-marker uppercase text-4xl text-dark-900">45+ Jahre</div>
                         <div className="text-dark-900 font-bold font-marker uppercase">Erfahrung</div>
                     </div>
                </div>
            </div>
        </section>

        {/* Owner Section */}
        <section
            className="relative overflow-hidden rounded-[3rem] bg-dark-900 text-white shadow-2xl border-4 border-dark-900"
        >
             <div className="absolute inset-0 z-0">
                <img src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?auto=format&fit=crop&w=1600&q=80" alt="Kitchen Background" className="w-full h-full object-cover opacity-20" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-r from-dark-900 via-dark-900/95 to-transparent"></div>
             </div>

            <div className="relative z-10 p-8 md:p-16 flex flex-col items-center text-center">
                <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 text-sunflower font-marker uppercase text-lg mb-6 justify-center">
                        <Award size={20} /> Inhabergeführt
                    </div>
                    <h2 className="font-marker text-5xl md:text-6xl text-white mb-8 leading-tight">
                        Ein Herz für <br/><span className="text-sunflower text-comic-stroke">echte Qualität.</span>
                    </h2>

                    <div className="relative mb-8">
                        <Quote className="absolute -top-6 -left-6 text-gold-500/20" size={60} />
                        <p className="text-gray-300 text-lg md:text-2xl leading-relaxed font-bold italic relative z-10">
                            "Am 01. Mai 2016 habe ich, Axel Reckziegel, den Grill von Familie Sundermann übernommen.
                            Mein Credo ist bis heute: Freundlichkeit am Gast, Ehrlichkeit bezüglich der Ware und Sauberkeit."
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                         <div className="w-20 h-20 bg-sunflower rounded-full border-2 border-white flex items-center justify-center text-dark-900 font-marker text-2xl mb-2">AR</div>
                        <div>
                            <div className="font-marker text-white text-3xl uppercase">Axel Reckziegel</div>
                            <div className="text-sunflower font-bold font-marker uppercase tracking-wider">Inhaber</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
};