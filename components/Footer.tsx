import React, { useState } from 'react';
import { Page } from '../App';
import { CONTACT_INFO } from '../constants';
import { MapPin, Phone, Clock, Mail, Navigation, Banknote, CreditCard, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';

export const Footer: React.FC<{ onNavigate: (p: Page) => void }> = ({ onNavigate }) => {
  const [easterEggActive, setEasterEggActive] = useState(false);

  return (
    <footer className="relative mt-20 w-full overflow-hidden z-20">

      {/* Main Footer Container - Comic Style Border Top */}
      <div className="relative bg-bronze-900 text-white pt-16 pb-12 border-t-4 border-dark-900">

        {/* NEW BACKGROUND: Clean Diagonal 'Grill' Stripes & Soft Light */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* 1. Soft Radial Light from Top */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-60"></div>

            {/* 2. Diagonal Stripes Pattern (Grill Marks) */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `repeating-linear-gradient(45deg, #ffffff 0, #ffffff 1px, transparent 0, transparent 30px)`
                }}
            />
        </div>

        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-12 relative z-10">

            {/* Brand Column */}
            <div>
            {/* NEW LOGO STYLE IN FOOTER */}
            <div className="font-marker text-3xl tracking-wide text-sunflower mb-6 uppercase text-comic-stroke whitespace-nowrap transform origin-left">
                PlantagenGrill
            </div>
            <p className="text-gray-300 leading-relaxed mb-6 font-medium">
                Qualität seit 1990. <br/>
                Axel Reckziegel & Team.
            </p>

            {/* WIFI - STATIC TEXT */}
            <div className="text-gray-400 select-none mb-4">
                <span>Free WiFi</span>
            </div>

            {/* PAYMENT METHODS BADGE */}
            <div className="pt-4 border-t border-white/10">
                <p className="text-xs font-bold text-gold-500 uppercase tracking-widest mb-3">Wir akzeptieren</p>
                <div className="flex flex-wrap gap-2">
                    <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg text-sm text-gray-200" title="Barzahlung">
                        <Banknote size={16} className="text-green-400" />
                        <span>Bar</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg text-sm text-gray-200" title="Kontaktlos bezahlen">
                        <CreditCard size={16} className="text-blue-400" />
                        <span>Karte & Kontaktlos</span>
                    </div>
                </div>
            </div>
            </div>

            {/* Quick Links */}
            <div className="interactive-area">
            <h4 className="font-bold text-lg mb-6 text-gold-500 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4">
                <li><button onClick={() => onNavigate('home')} className="text-gray-400 hover:text-white transition-colors">Startseite</button></li>
                <li><button onClick={() => onNavigate('menu')} className="text-gray-400 hover:text-white transition-colors">Speisekarte</button></li>
                <li><button onClick={() => onNavigate('about')} className="text-gray-400 hover:text-white transition-colors">Über Uns</button></li>
                <li><button onClick={() => onNavigate('contact')} className="text-gray-400 hover:text-white transition-colors">Kontakt & Anfahrt</button></li>
            </ul>
            </div>

            {/* Contact */}
            <div className="interactive-area">
            <h4 className="font-bold text-lg mb-6 text-gold-500 uppercase tracking-widest text-sm">Kontakt</h4>
            <ul className="space-y-4">
                <li className="flex gap-3 text-gray-400">
                    <MapPin className="text-gold-500 shrink-0" />
                    <span>{CONTACT_INFO.address}</span>
                </li>
                <li className="flex gap-3 text-gray-400">
                    <Phone className="text-gold-500 shrink-0" />
                    <div className="flex flex-col">
                        <a href={`tel:${CONTACT_INFO.phone1}`} className="hover:text-white transition-colors whitespace-nowrap">{CONTACT_INFO.phone1}</a>
                        <a href={`tel:${CONTACT_INFO.phone2}`} className="hover:text-white transition-colors whitespace-nowrap">{CONTACT_INFO.phone2}</a>
                    </div>
                </li>
                <li className="flex gap-3 text-gray-400">
                     <Mail className="text-gold-500 shrink-0" />
                     <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white transition-colors break-all">{CONTACT_INFO.email}</a>
                </li>
                <li className="flex gap-3 text-gray-400">
                    <Clock className="text-gold-500 shrink-0" />
                    <div>
                        <div>Di - So: 10:30 - 21:00</div>
                        <div className="text-gold-500 font-bold">Montag: Ruhetag</div>
                    </div>
                </li>
            </ul>
            </div>

            {/* Map Teaser - INCREASED HEIGHT & BETTER SYMBOL */}
            <div className="interactive-area">
                <h4 className="font-bold text-lg mb-6 text-gold-500 uppercase tracking-widest text-sm">Hier finden Sie uns</h4>
                <a
                    href={CONTACT_INFO.mapsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="block w-full h-56 bg-white/5 rounded-2xl relative overflow-hidden group border-2 border-white/10 hover:border-gold-500 transition-all duration-300 hover:shadow-lg hover:shadow-gold-500/10"
                >
                    {/* SVG Map Pattern */}
                    <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity">
                        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                            <pattern id="footerGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-gray-400"/>
                            </pattern>
                            <rect width="100%" height="100%" fill="url(#footerGrid)" />
                            <path d="M 0 50 Q 150 150 300 100" stroke="currentColor" strokeWidth="2" fill="none" className="text-gray-400" strokeDasharray="5 5"/>
                        </svg>
                    </div>

                    {/* Better Symbol Composition */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 transform group-hover:scale-110 transition-transform duration-500">
                         <div className="relative">
                            <MapPin size={48} className="text-gold-500 fill-gold-500/20 animate-bounce" style={{ animationDuration: '2s' }} />
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 w-8 h-2 bg-black/40 blur-sm rounded-full"></div>
                         </div>
                         <div className="flex items-center gap-1 text-xs text-gold-500 font-marker uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                            <Navigation size={12} />
                            <span>15 Min von Innenstadt</span>
                         </div>
                    </div>

                    <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                        <span className="text-xs font-bold bg-white text-bronze-900 px-4 py-2 rounded-full shadow hover:bg-gold-500 hover:text-white transition-colors border border-bronze-900/10">Route planen</span>
                    </div>
                </a>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 text-center text-xs text-gray-500 flex flex-col items-center justify-center gap-2 interactive-area relative z-10">
            <motion.span
                className="text-gray-400 cursor-pointer select-none"
                whileTap={{ scale: 0.9 }}
                onClick={() => setEasterEggActive(!easterEggActive)}
            >
                {easterEggActive ? (
                     <span className="text-gold-500 font-marker text-lg animate-pulse">✨ Guten Appetit! 🍟</span>
                ) : (
                    `© 2026 Plantagengrill Detmold. Alle Rechte vorbehalten.`
                )}
            </motion.span>
        </div>
      </div>
    </footer>
  );
};