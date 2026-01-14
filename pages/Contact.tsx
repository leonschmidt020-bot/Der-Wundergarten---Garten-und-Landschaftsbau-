import React from 'react';
import { CONTACT_INFO } from '../constants';
import { Phone, Clock, Navigation, Mail, Briefcase, MapPin, Car, Accessibility, CreditCard, UserCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  return (
    <div className="w-full px-4 md:px-8 pb-12">
        {/* REMOVED 'y: -20' */}
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center mb-12 md:mb-16 pt-12"
        >
            <h1 className="font-display text-5xl md:text-7xl text-dark-900 mb-6 font-black tracking-tight">Kontakt</h1>
            <p className="text-gray-500 text-xl font-medium">Besuchen Sie uns am Plantagenweg 97.</p>
        </motion.div>

        {/*
            GRID CONTAINER
        */}
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-6 lg:gap-8 lg:h-[620px] items-stretch mb-12">

            {/* LINKTE SEITE: MAP / GEBÄUDE - NEUES DESIGN (Passend zur rechten Seite) */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex-1 glass-card bg-gold-50/50 p-8 md:p-12 rounded-[3rem] flex flex-col items-start justify-center gap-8 shadow-xl border border-gold-100/50 relative overflow-hidden group liquid-hover"
            >
                {/* Abstract Map Background Pattern */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                     <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="smallGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                            </pattern>
                            <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
                                <rect width="80" height="80" fill="url(#smallGrid)"/>
                                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeWidth="1"/>
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" className="text-dark-900" />
                        {/* Stylized Route Line */}
                         <path d="M -50 300 Q 150 400 300 100 T 800 50" stroke="#C5A059" strokeWidth="4" fill="none" strokeDasharray="10 10" />
                    </svg>
                </div>

                {/* Decorative Background Blob */}
                <div className="absolute -right-20 -top-20 w-80 h-80 bg-white rounded-full blur-[60px] pointer-events-none opacity-80"></div>

                {/* Icon Circle - Made it stand out more */}
                <div className="w-28 h-28 bg-sunflower rounded-full flex items-center justify-center text-dark-900 shadow-[6px_6px_0px_#1a1a1a] shrink-0 border-2 border-dark-900 group-hover:scale-110 transition-transform duration-500 z-10 relative">
                     {/* Bouncing Pin */}
                    <MapPin size={48} className="text-dark-900 relative z-10 fill-dark-900/10" />
                    <div className="absolute inset-0 bg-white/20 rounded-full animate-ping opacity-20"></div>
                </div>

                <div className="relative z-10 w-full space-y-6">
                    <div>
                        <h3 className="font-display font-black text-dark-900 text-3xl mb-2">Hier finden Sie uns</h3>
                        <p className="text-gold-600 font-bold uppercase tracking-wider text-sm">Der Goldene Imbiss</p>
                    </div>

                    {/* Address Text */}
                    <div className="text-dark-900 text-xl font-medium leading-relaxed max-w-sm bg-white/60 p-6 rounded-2xl border border-white shadow-sm backdrop-blur-sm">
                        <p className="font-bold text-2xl mb-1">Plantagengrill</p>
                        <p>{CONTACT_INFO.address.split(',')[0]}</p>
                        <p>{CONTACT_INFO.address.split(',')[1]}</p>
                    </div>

                    {/* Added Features to fill space */}
                    <div className="flex flex-wrap gap-3">
                         <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-gold-200 text-sm font-bold text-dark-900 shadow-sm">
                            <Car size={16} className="text-gold-500" />
                            Kostenlose Parkplätze
                         </div>
                         <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-gold-200 text-sm font-bold text-dark-900 shadow-sm">
                            <Accessibility size={16} className="text-gold-500" />
                            Barrierefrei
                         </div>
                         <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-gold-200 text-sm font-bold text-dark-900 shadow-sm">
                            <CreditCard size={16} className="text-gold-500" />
                            Bar & Karte
                         </div>
                    </div>

                    <a
                        href={CONTACT_INFO.mapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full md:w-auto bg-dark-900 text-white px-8 py-4 rounded-xl font-bold inline-flex items-center justify-center gap-3 hover:bg-sunflower hover:text-dark-900 transition-all shadow-[4px_4px_0px_#cca000] hover:shadow-[4px_4px_0px_#1a1a1a] border-2 border-dark-900 group/btn mt-2"
                    >
                        <Navigation size={20} className="group-hover/btn:rotate-12 transition-transform" />
                        Route starten
                    </a>
                </div>
            </motion.div>

            {/* RECHTE SEITE: INFOS (Gestapelt) */}
            <div className="flex flex-col gap-6 lg:gap-8 h-full">

                {/* 1. Phone Card (Oben) */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex-1 glass-card bg-white p-8 md:p-12 rounded-[3rem] flex flex-col md:flex-row items-center gap-8 shadow-xl border border-gold-100/50 relative overflow-hidden group liquid-hover justify-center"
                >
                    <div className="w-24 h-24 bg-gold-50 rounded-full flex items-center justify-center text-gold-600 shadow-inner shrink-0 border border-gold-200 group-hover:scale-110 transition-transform duration-500">
                        <Phone size={40} />
                    </div>
                    <div className="text-center md:text-left">
                        <h3 className="font-display font-black text-dark-900 text-3xl mb-2">Ruf uns an</h3>

                        <p className="text-gray-500 mb-4 font-medium text-sm md:text-base leading-tight max-w-xs">
                            Wenn Sie Fragen haben, rufen Sie uns gerne an oder kommen Sie einfach vorbei!
                        </p>

                        <p className="text-gold-600 mb-4 font-bold text-sm uppercase tracking-widest bg-gold-50 inline-block px-3 py-1 rounded-full">
                            Vorbestellung
                        </p>
                        <div className="flex flex-col gap-2">
                            <a href={`tel:${CONTACT_INFO.phone1}`} className="text-2xl md:text-3xl font-display font-bold text-dark-900 hover:text-gold-500 transition-colors whitespace-nowrap">
                                {CONTACT_INFO.phone1}
                            </a>
                            <a href={`tel:${CONTACT_INFO.phone2}`} className="text-xl md:text-2xl font-display font-bold text-gray-400 hover:text-gold-500 transition-colors whitespace-nowrap">
                                {CONTACT_INFO.phone2}
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* 2. Opening Hours Card (Unten) */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex-1 bg-bronze-900 p-8 md:p-12 rounded-[3rem] flex flex-col md:flex-row items-center gap-8 text-white shadow-2xl relative overflow-hidden text-center md:text-left liquid-hover justify-center group"
                >
                    {/* Background decor */}
                    <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/10 rounded-full blur-[60px] -mr-20 -mt-20 pointer-events-none group-hover:bg-gold-500/20 transition-colors duration-1000"></div>

                    <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center shrink-0 relative z-10 border border-white/10 text-gold-500 group-hover:scale-110 transition-transform duration-500 backdrop-blur-sm">
                        <Clock size={40} />
                    </div>

                    <div className="relative z-10 w-full md:w-auto">
                        <h3 className="font-display font-black text-3xl mb-4 text-white">Öffnungszeiten</h3>

                        <div className="space-y-3 text-gray-300 text-xl mb-6 w-full">
                            <div className="flex justify-between md:justify-start gap-12 border-b border-white/10 pb-3">
                                <span className="font-medium">Di - So</span>
                                <span className="font-bold text-gold-400 tabular-nums">10:30 - 21:00</span>
                            </div>
                        </div>

                        <div className="inline-flex items-center gap-2 text-bronze-900 font-bold bg-gold-500 px-6 py-2 rounded-full text-sm shadow-lg shadow-gold-900/20 transform group-hover:-translate-y-1 transition-transform">
                            <span className="w-2 h-2 bg-bronze-900 rounded-full animate-pulse"></span>
                            Montag Ruhetag
                        </div>
                    </div>
                </motion.div>

            </div>
        </div>

        {/* JOB OFFER SECTION */}
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto mt-16 mb-12"
        >
            <div className="bg-sunflower p-8 md:p-12 rounded-[2.5rem] border-2 border-dark-900 shadow-[8px_8px_0px_#1a1a1a] transform rotate-1 hover:rotate-0 transition-transform duration-300 relative overflow-hidden text-left">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                    <Briefcase size={120} className="text-dark-900" />
                </div>

                <div className="relative z-10 w-full">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6 border-b border-dark-900/10 pb-6">
                        <div className="bg-white/90 p-3 rounded-2xl border-2 border-dark-900 inline-block shadow-sm">
                            <UserCheck size={32} className="text-dark-900" />
                        </div>
                        <div>
                            <h2 className="font-marker text-3xl md:text-4xl text-dark-900 text-comic-stroke-white leading-tight">
                                Mitarbeiter/in in Teilzeit gesucht
                            </h2>
                            <p className="font-bold text-sm text-dark-900/70 uppercase tracking-widest mt-1">
                                Verfasst von Axel Reckziegel
                            </p>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="bg-white/60 p-6 md:p-8 rounded-2xl border border-white mb-8 backdrop-blur-sm">
                        <p className="text-dark-900 text-lg md:text-xl font-bold mb-4 leading-relaxed">
                            Zur Verstärkung unseres Teams suchen wir <span className="text-curry-600">1 Mitarbeiter/in in Teilzeit (70 - 80 Std im Monat)</span> ab sofort.
                        </p>
                        <p className="text-dark-900 font-medium text-lg mb-6">
                            Für den Verkauf und Zubereitung im Grill.
                        </p>

                        <div className="flex flex-col gap-2 text-dark-900/80 text-sm md:text-base font-medium bg-sunflower/20 p-4 rounded-xl border border-sunflower/30">
                            <div className="flex items-start gap-2">
                                <Clock size={18} className="mt-1 shrink-0" />
                                <span>Arbeitszeiten nach Absprache.</span>
                            </div>
                            <div className="flex items-start gap-2">
                                <Clock size={18} className="mt-1 shrink-0" />
                                <span>Öffnungszeiten des Grills: Montag Ruhetag, Dienstag bis Sonntags 10:30 Uhr bis 21:00 Uhr.</span>
                            </div>
                        </div>
                    </div>

                    {/* Action */}
                    <div className="text-center md:text-left">
                        <a
                            href={`mailto:${CONTACT_INFO.email}`}
                            className="flex w-full md:w-auto md:inline-flex items-center justify-center gap-3 bg-dark-900 text-white px-6 md:px-8 py-4 rounded-xl font-marker text-lg md:text-xl border-2 border-dark-900 shadow-[4px_4px_0px_#cca000] hover:bg-white hover:text-dark-900 hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                        >
                            <Mail size={24} className="shrink-0" />
                            Jetzt bewerben: {CONTACT_INFO.email}
                        </a>
                    </div>
                </div>
            </div>
        </motion.div>
    </div>
  );
};