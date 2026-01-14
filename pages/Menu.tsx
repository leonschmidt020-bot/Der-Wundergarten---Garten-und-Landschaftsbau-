import React, { useRef, useState, useEffect, useCallback } from 'react';
import { MENU_ITEMS } from '../constants';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, IceCream, Coffee, Lightbulb, MessageCircle, Star, Utensils, Layers, Salad, ChevronRight, ChevronLeft, Wheat, Beef } from 'lucide-react';
import { MiniGame } from '../components/MiniGame';

// MAPPING CATEGORIES TO ICONS
const CATEGORY_CONFIG = [
    { id: 'Spezialitäten', icon: Star, label: 'Spezial', color: 'text-sunflower' },
    { id: 'Würstchen', icon: Flame, label: 'Wurst', color: 'text-curry-500' },
    { id: 'Schnitzel & Fleisch', icon: Utensils, label: 'Schnitzel', color: 'text-orange-500' },
    { id: 'Burger', icon: Layers, label: 'Burger', color: 'text-amber-700' },
    { id: 'Beilagen & Salate', icon: Salad, label: 'Beilagen', color: 'text-green-600' }
];

// FLUID TRANSITION SETTINGS (Updated to Spring)
const fluidSpring = {
    type: "spring" as any,
    stiffness: 300,
    damping: 25,
    mass: 1
};

// --- SUB-COMPONENT FOR MENU LIST ITEM ---
const MenuCard: React.FC<{ item: typeof MENU_ITEMS[0] }> = ({ item }) => {
    return (
        <motion.div
            whileHover={{
                y: -8,
                scale: 1.02,
                transition: { type: "spring" as any, stiffness: 400, damping: 15 }
            }}
            whileTap={{ scale: 0.98 }}
            className="group w-full bg-white rounded-[2rem] border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] overflow-hidden flex flex-col md:flex-row h-auto md:min-h-[180px] transition-colors duration-300 transform-gpu will-change-transform"
        >
            {/* IMAGE SECTION */}
            <div className="w-full h-48 md:h-auto md:w-[35%] relative border-b-2 md:border-b-0 md:border-r-2 border-dark-900 bg-gray-100 overflow-hidden shrink-0 select-none">
                <img
                    src={item.image}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 select-none pointer-events-none"
                    loading="lazy"
                    decoding="async"
                />
            </div>

            {/* CONTENT SECTION */}
            <div className="w-full md:w-[65%] p-5 md:p-6 flex flex-col justify-between bg-white relative">
                <div>
                    <div className="flex justify-between items-start gap-4 mb-3">
                        <h3 className="font-marker text-lg md:text-xl uppercase text-dark-900 leading-tight break-words group-hover:text-sunflower transition-colors duration-300">
                            {item.name}
                        </h3>
                        <span className="font-bold font-marker text-xl md:text-2xl text-curry-600 whitespace-nowrap shrink-0">
                            {item.price}
                        </span>
                    </div>
                    <p className="text-sm md:text-base text-dark-800 font-medium leading-relaxed mb-4">
                        {item.description}
                    </p>
                </div>
                {item.funFact && (
                    <div className="mt-2 bg-gold-50 p-3 rounded-xl border border-gold-200 flex items-start gap-3">
                        <Lightbulb size={18} className="fill-gold-500 text-gold-600 shrink-0 mt-0.5" />
                        <p className="text-xs md:text-sm font-bold text-dark-900 leading-snug">
                            {item.funFact}
                        </p>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORY_CONFIG[0].id);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const navContainerRef = useRef<HTMLDivElement>(null);

  const triggerGimmick = (e: React.MouseEvent, emoji: string) => {
     const detail = { emoji, x: e.clientX, y: e.clientY };
     window.dispatchEvent(new CustomEvent('trigger-gimmick', { detail }));
  };

  const checkScroll = useCallback(() => {
      if (!navContainerRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = navContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 5);
  }, []);

  useEffect(() => {
      const el = navContainerRef.current;
      if (!el) return;
      el.addEventListener('scroll', checkScroll, { passive: true });
      checkScroll();
      window.addEventListener('resize', checkScroll, { passive: true });
      return () => {
          el.removeEventListener('scroll', checkScroll);
          window.removeEventListener('resize', checkScroll);
      };
  }, [checkScroll]);

  const scrollToCategory = (catId: string) => {
      setActiveCategory(catId);
      const element = document.getElementById(catId);
      if (element) {
          const headerOffset = 180;
          const elementPosition = element.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
      const btnId = `nav-btn-${catId}`;
      const btnElement = document.getElementById(btnId);
      if (navContainerRef.current && btnElement) {
          const container = navContainerRef.current;
          const scrollLeft = btnElement.offsetLeft - (container.offsetWidth / 2) + (btnElement.offsetWidth / 2);
          container.scrollTo({ left: scrollLeft, behavior: 'smooth' });
      }
  };

  return (
    <div className="min-h-screen w-full bg-transparent">

        {/* HEADER SECTION */}
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={fluidSpring}
            className="pt-4 md:pt-24 pb-4 md:pb-8 text-center px-4 md:px-6"
        >
            <h1 className="font-marker text-comic-stroke text-5xl md:text-8xl text-sunflower mb-6 transform -rotate-2">Speisekarte</h1>
            <div className="mb-6 md:mb-12 mt-4 md:mt-8 flex justify-center">
                 <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.1, ...fluidSpring }}
                    className="inline-block bg-sunflower text-dark-900 px-6 py-3 md:px-8 md:py-4 rounded-2xl border-2 border-dark-900 shadow-[3px_3px_0px_#1a1a1a] relative group transition-transform cursor-default"
                 >
                     <div className="absolute -top-3 -left-3 text-curry-500 animate-bounce"><Flame size={24} className="md:w-8 md:h-8" fill="currentColor" /></div>
                     <div className="absolute -bottom-3 -right-3 text-curry-500 animate-bounce delay-100"><Flame size={24} className="md:w-8 md:h-8" fill="currentColor" /></div>
                     <h2 className="font-marker text-xl md:text-4xl uppercase leading-none tracking-wide">
                         Donnerstag ist<br/>
                         <span className="text-white text-comic-stroke-black drop-shadow-md">Haxen Tag!</span>
                     </h2>
                 </motion.div>
            </div>
        </motion.div>

        {/* STICKY CATEGORY NAV - POSITIONED TO SIT UNDER MAIN HEADER */}
        {/* FIX: Increased z-index to 40 and adjusted top values to clear the main header */}
        <div className="sticky top-[75px] md:top-[110px] z-40 bg-[#fdfbf7]/95 backdrop-blur-md border-b border-dark-900/10 shadow-sm pt-2 pb-2 mb-8 transition-all duration-300">
            <div className="relative max-w-6xl mx-auto">
                <div
                    ref={navContainerRef}
                    className="flex gap-2 overflow-x-auto no-scrollbar px-4 md:justify-center py-2 snap-x"
                >
                    {CATEGORY_CONFIG.map((cat) => (
                        <button
                            key={cat.id}
                            id={`nav-btn-${cat.id}`}
                            onClick={() => scrollToCategory(cat.id)}
                            className="relative px-5 py-2.5 rounded-full flex items-center gap-2 transition-all shrink-0 snap-center outline-none z-10"
                        >
                            {activeCategory === cat.id && (
                                <motion.div
                                    layoutId="activeCategoryPill"
                                    className="absolute inset-0 bg-dark-900 rounded-full shadow-[2px_2px_0px_#FFC800] border-2 border-dark-900"
                                    transition={{ type: "spring" as any, stiffness: 300, damping: 25 }}
                                />
                            )}
                            <span className={`relative z-10 flex items-center gap-2 font-marker uppercase tracking-wide text-sm md:text-base ${activeCategory === cat.id ? 'text-white' : 'text-dark-900'}`}>
                                <cat.icon size={18} className={activeCategory === cat.id ? 'text-sunflower' : cat.color} />
                                {cat.label}
                            </span>
                        </button>
                    ))}
                </div>

                <AnimatePresence>
                {canScrollLeft && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute top-0 bottom-0 left-0 w-20 pointer-events-none md:hidden flex justify-start items-center pl-3 bg-gradient-to-r from-[#fdfbf7] via-[#fdfbf7]/80 to-transparent z-40">
                         <motion.button onClick={() => navContainerRef.current?.scrollBy({ left: -150, behavior: 'smooth' })} whileTap={{ scale: 0.9 }} className="pointer-events-auto text-dark-900 bg-white rounded-full p-2 shadow-[2px_2px_0px_#1a1a1a] border-2 border-dark-900">
                            <ChevronLeft size={20} strokeWidth={3} />
                         </motion.button>
                    </motion.div>
                )}
                </AnimatePresence>

                <AnimatePresence>
                {canScrollRight && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute top-0 bottom-0 right-0 w-24 pointer-events-none md:hidden flex justify-end items-center pr-3 bg-gradient-to-l from-[#fdfbf7] via-[#fdfbf7] to-transparent z-40">
                         <motion.button onClick={() => navContainerRef.current?.scrollBy({ left: 150, behavior: 'smooth' })} animate={{ x: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }} whileTap={{ scale: 0.9 }} className="pointer-events-auto text-dark-900 bg-sunflower rounded-full p-2 shadow-[2px_2px_0px_#1a1a1a] border-2 border-dark-900">
                            <ChevronRight size={24} strokeWidth={3} />
                         </motion.button>
                    </motion.div>
                )}
                </AnimatePresence>
            </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 md:px-6 pb-24">
            {CATEGORY_CONFIG.map((category) => (
                <div key={category.id} id={category.id} className="mb-16 md:mb-24 w-full scroll-mt-48">
                    <div className="mb-8 flex items-center gap-4">
                         <div className="h-px bg-dark-900/20 flex-grow"></div>
                         <div className="inline-block px-6 py-2 rounded-2xl bg-sunflower border-2 border-dark-900 shadow-[3px_3px_0px_#1a1a1a] transform -rotate-1">
                            <h2 className="text-xl md:text-3xl font-marker uppercase text-dark-900 flex items-center gap-3">
                                <category.icon size={24} className="text-dark-900" />
                                {category.id}
                            </h2>
                         </div>
                         <div className="h-px bg-dark-900/20 flex-grow"></div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 w-full">
                        {MENU_ITEMS.filter(item => item.category === category.id).map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }}
                                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                viewport={{ once: true, margin: "50px" }}
                                transition={{
                                    delay: index * 0.05,
                                    type: "spring" as any,
                                    stiffness: 150,
                                    damping: 20
                                }}
                                className="w-full"
                            >
                                <MenuCard item={item} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            ))}

            {/* DRINKS & ICE CREAM */}
             <div className="mb-16 w-full">
                <div className="bg-white p-6 md:p-12 rounded-[2.5rem] border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] text-center relative overflow-hidden w-full">
                    <div className="absolute top-0 left-0 w-full h-3 bg-sunflower"></div>
                    <h3 className="font-marker text-2xl md:text-4xl text-dark-900 mb-8">Durstig oder Lust auf Eis?</h3>
                    <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-16">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={(e) => triggerGimmick(e, '☕')} className="flex items-center gap-4 cursor-pointer p-4 rounded-2xl hover:bg-gray-50 transition-colors select-none w-full md:w-auto border-2 border-transparent hover:border-dark-900/10">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center border-2 border-dark-900 shrink-0 shadow-sm">
                                <Coffee size={32} className="text-dark-900" />
                            </div>
                            <div className="text-left">
                                <div className="font-marker text-xl text-dark-900 uppercase">Getränke</div>
                                <p className="text-gray-600 font-medium text-sm">Gekühlte Softdrinks & Kaffee</p>
                            </div>
                        </motion.div>
                         <div className="hidden md:block w-0.5 h-16 bg-gray-100"></div>
                         <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={(e) => triggerGimmick(e, '🍦')} className="flex items-center gap-4 cursor-pointer p-4 rounded-2xl hover:bg-gray-50 transition-colors select-none w-full md:w-auto border-2 border-transparent hover:border-dark-900/10">
                            <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center border-2 border-dark-900 shrink-0 shadow-sm">
                                <IceCream size={32} className="text-dark-900" />
                            </div>
                            <div className="text-left">
                                <div className="font-marker text-xl text-dark-900 uppercase">Eis</div>
                                <p className="text-gray-600 font-medium text-sm">Verschiedene Eissorten</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <div className="text-center text-xs text-gray-500 mt-12 bg-white p-6 md:p-8 rounded-3xl border-2 border-dark-900 shadow-[3px_3px_0px_#1a1a1a]">
                <div className="mb-6 md:mb-8 p-4 md:p-6 bg-gold-50 rounded-2xl border border-gold-200 relative overflow-hidden">
                    <MessageCircle className="absolute -top-4 -left-4 text-gold-200 w-24 h-24 transform -rotate-12 opacity-50" />
                    <div className="relative z-10">
                        <p className="text-dark-900 font-bold text-base md:text-lg font-marker uppercase mb-2">Fragen?</p>
                        <p className="text-dark-900 text-sm md:text-base font-medium leading-relaxed max-w-2xl mx-auto">
                            Haben Sie Sonderwünsche oder Fragen zu unseren Gerichten? <br/>
                            <span className="font-bold text-gold-600">Sprechen Sie uns einfach an</span> – wir helfen Ihnen gerne weiter!
                        </p>
                    </div>
                </div>

                {/* SUPPLIER INFO */}
                <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto mb-8 text-left">
                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <Beef className="text-curry-500 shrink-0" size={20} />
                        <div>
                            <span className="font-bold text-dark-900 block mb-1 uppercase text-xs tracking-wider">Fleischqualität</span>
                            <span className="text-gray-600 leading-snug">
                                Wir beziehen unser Fleisch ausschließlich von der <strong>Schlachterei Kruel</strong>.
                            </span>
                        </div>
                    </div>
                    <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <Wheat className="text-sunflower shrink-0" size={20} />
                        <div>
                            <span className="font-bold text-dark-900 block mb-1 uppercase text-xs tracking-wider">Backwaren</span>
                            <span className="text-gray-600 leading-snug">
                                Frischgebackene Sesambrötchen von der <strong>Konditorei Burre & Frank Hilgenstöhler</strong> aus Detmold.
                            </span>
                        </div>
                    </div>
                </div>

                <p className="mb-2 font-bold font-marker text-base uppercase">Zusatzstoffe & Allergene</p>
                <p className="max-w-3xl mx-auto leading-relaxed text-[10px] md:text-xs text-gray-400">
                    Legende Zusatzstoffe: 1 Phosphat, 2 Milcheiweiß, 3 Farbstoff, 4 Geschmacksverstärker, 5 Konservierungsstoffe, 6 Antioxidantien, 7 Süßungsmittel, 8 Nitritpökelsalz.<br/>
                    Allergene: A Eier, B Gluten, C Sellerie, D Senf, E Sesam, F Milch.
                </p>
            </div>
            <MiniGame />
        </div>
    </div>
  );
};