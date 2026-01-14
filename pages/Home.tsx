import React, { useState, useEffect, useRef } from 'react';
import { Page } from '../App';
import { Star, Quote, Phone, Navigation, MapPin, Flame, ArrowRight, ArrowLeft } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { motion, Variants, useMotionValue, animate, useTransform, PanInfo, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { getShopStatus, ShopStatus } from '../utils/openingTimes';
import { ScrollImageSequence } from '../components/ScrollImageSequence';
import { MenuSection } from '../components/MenuSection';
import { Gamepad2 } from 'lucide-react';

const REVIEWS = [
    {
        name: "M. B.",
        text: "Wir sind heute auf der Durchreise hier angehalten und hatten Jägerschnitzel mit Pommes. Die Portionen waren mehr als ausreichend und sehr lecker.",
        rating: 5,
        initial: "M"
    },
    {
        name: "sh4m4n1c",
        text: "Beste Pommes Mayo weit und breit! Viel Salz, viel Mayo. Ich liebe diesen Laden und komme jetzt immer wieder.",
        rating: 5,
        initial: "S"
    },
    {
        name: "Schluse",
        text: "Mein Lieblingsgrill in Heidenoldendorf. Lecker, liebevoll zubereitet, gute Auswahl.",
        rating: 5,
        initial: "S"
    },
    {
        name: "Michael S.",
        text: "Das beste Hähnchen in ganz Detmold! Die Haut ist immer knusprig und das Fleisch saftig.",
        rating: 5,
        initial: "M"
    },
    {
        name: "Sabine K.",
        text: "Man schmeckt einfach, dass das Fleisch von Kruel kommt. Und die hausgemachte Currysauce ist ein Traum.",
        rating: 5,
        initial: "S"
    },
    {
        name: "Torsten B.",
        text: "Super freundliches Team, sehr sauber und immer frisch. Der 'Hamburger Dicki' ist mein Favorit.",
        rating: 5,
        initial: "T"
    }
];

// --- MARQUEE COMPONENT (MEMOIZED FOR PERFORMANCE) ---
// Prevents re-rendering when parent state (like the LIEBEN text) changes
const Marquee = React.memo(() => {
    return (
        <div className="w-full bg-sunflower overflow-hidden py-3 md:py-4 mb-8 shadow-sm relative z-10 select-none pointer-events-none transform-gpu">
            <div className="absolute top-0 left-0 w-full h-px bg-white/30"></div>
            <div className="absolute bottom-0 left-0 w-full h-px bg-dark-900/10"></div>

            <motion.div
                className="whitespace-nowrap flex gap-12 items-center will-change-transform"
                animate={{ x: [0, -1000] }}
                transition={{
                    repeat: Infinity,
                    duration: 40,
                    ease: "linear"
                }}
            >
                {[...Array(6)].map((_, i) => (
                    <div key={i} className="flex items-center gap-12 opacity-90">
                        <span className="font-marker text-dark-900 text-lg md:text-2xl uppercase tracking-wide">
                            👋 Moin! Schön, dass du da bist
                        </span>
                        <Star size={16} className="fill-white text-white" />
                        <span className="font-marker text-white text-lg md:text-2xl uppercase tracking-wide drop-shadow-sm">
                            Heute frisch vom Grill
                        </span>
                        <Star size={16} className="fill-dark-900 text-dark-900" />
                    </div>
                ))}
            </motion.div>
        </div>
    );
});

export const Home: React.FC<{ onNavigate: (p: Page) => void }> = ({ onNavigate }) => {
    const heroImage = 'https://res.cloudinary.com/dvopkqslv/image/upload/v1766057783/IMG_6771_vy9rxd.jpg';
    const hungerImage = 'https://res.cloudinary.com/dvopkqslv/image/upload/v1766058112/IMG_6775_ud4me2.jpg';

    // Images for the sequence
    const sequenceImages = [
        'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062820/ugki9bnl9egit9bz7hxa.jpg',
        'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062821/aniibpeadih2mykxmdx8.jpg',
        'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062823/cjpm5oopsug6e3nkjzgg.jpg',
        'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766062822/ippkdvob8rt5afmzwdiw.jpg',
        'https://res.cloudinary.com/dezslow3h/image/upload/q_100/v1766063623/kjwnfnyapx7pabemkcrn.jpg'
    ];

    const [shopStatus, setShopStatus] = useState<ShopStatus>(getShopStatus());

    // --- INFINITE CAROUSEL LOGIC ---
    const extendedReviews = [...REVIEWS, ...REVIEWS];
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(true);
    const [isMobile, setIsMobile] = useState(true);
    const isMobileRef = useRef(true);
    const [isPaused, setIsPaused] = useState(false);

    // Logic for the funny "LIEEEBEN" animation based on Scroll
    const [loveText, setLoveText] = useState("LIEBEN");
    const headlineRef = useRef<HTMLHeadingElement>(null);

    const { scrollYProgress } = useScroll({
        target: headlineRef,
        offset: ["start 80%", "center 45%"]
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        // Logic adjustment:
        // Mobile: Reduced multiplier to 3 (was 5) -> One/Two Es less to fit screen
        // Desktop: 9 for full effect
        const multiplier = isMobileRef.current ? 3 : 9;

        const extraEs = Math.floor(latest * multiplier);
        const totalEs = Math.max(1, 1 + extraEs);
        const esString = "E".repeat(totalEs);

        // Performance: Only update state if string actually changed
        const newText = `LI${esString}BEN`;
        setLoveText(prev => prev === newText ? prev : newText);
    });

    useEffect(() => {
        const checkMobile = () => {
            const mobile = window.innerWidth < 1024;
            setIsMobile(mobile);
            isMobileRef.current = mobile;
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Items visible per screen
    const itemsPerView = isMobile ? 1 : 3;

    // Auto-Play Logic
    useEffect(() => {
        if (isPaused) return;

        const timer = setInterval(() => {
            handleNext();
        }, 5000);

        return () => clearInterval(timer);
    }, [currentIndex, isPaused]);

    // Handle snapping back to 0 silently
    const handleAnimationComplete = () => {
        if (currentIndex >= REVIEWS.length) {
            setIsTransitioning(false);
            setCurrentIndex(0);
        }
    };

    // Turn animation back on after a snap reset
    useEffect(() => {
        if (!isTransitioning) {
            const timer = setTimeout(() => {
                setIsTransitioning(true);
            }, 50);
            return () => clearTimeout(timer);
        }
    }, [isTransitioning]);

    const handleNext = () => {
        if (!isTransitioning) return;
        setCurrentIndex((prev) => prev + 1);
    };

    const handlePrev = () => {
        if (!isTransitioning) return;
        if (currentIndex === 0) {
            setIsTransitioning(false);
            setCurrentIndex(REVIEWS.length);
            setTimeout(() => {
                setIsTransitioning(true);
                setCurrentIndex(REVIEWS.length - 1);
            }, 50);
        } else {
            setCurrentIndex((prev) => prev - 1);
        }
    };

    useEffect(() => {
        setShopStatus(getShopStatus());
        const interval = setInterval(() => setShopStatus(getShopStatus()), 60000);
        return () => clearInterval(interval);
    }, []);

    const springFadeIn: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: "spring" as any, stiffness: 100, damping: 20 }
        }
    };

    const staggerContainer: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.1 }
        }
    };

    // Performance optimized spring for layout
    const layoutTransitionConfig = {
        type: "spring" as any,
        stiffness: 500, // Stiffer = faster snap
        damping: 30,
        mass: 0.8 // Lighter mass = faster settlement
    };

    return (
        <div className="w-full overflow-x-hidden">

            <Marquee />

            {/* HERO SECTION */}
            <section className="min-h-auto md:min-h-[85vh] flex items-start md:items-center justify-center relative px-4 md:px-8 py-6 md:py-12 z-20">
                <div className="max-w-7xl mx-auto w-full">

                    <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-stretch w-full">
                        {/* Left: Text & Actions */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                            className="order-2 lg:order-1 flex flex-col h-full"
                        >
                            <div className="bg-white/95 p-8 md:p-12 rounded-[2rem] w-full h-full lg:min-h-[600px] flex flex-col justify-center relative overflow-hidden group border-2 border-dark-900 shadow-[6px_6px_0px_#1a1a1a]">

                                <div className="relative z-10">
                                    {/* BADGE */}
                                    <motion.div variants={springFadeIn} className="inline-flex items-center gap-2 bg-dark-900 text-sunflower font-marker text-lg uppercase tracking-wide mb-6 px-4 py-2 transform -rotate-2">
                                        <Star size={16} className="fill-sunflower text-sunflower" />
                                        Der Goldene Imbiss
                                    </motion.div>

                                    <motion.h1 variants={springFadeIn} className="font-marker text-6xl md:text-7xl lg:text-8xl leading-[0.9] mb-8 text-comic-stroke">
                                        Echt.<br />
                                        Lecker.<br />
                                        <span className="text-sunflower">Goldig.</span>
                                    </motion.h1>

                                    <motion.p variants={springFadeIn} className="text-dark-900 text-lg md:text-xl max-w-lg mb-10 leading-relaxed font-bold font-body">
                                        Hausgemachte Saucen, krosse Pommes und das beste Hähnchen der Stadt. Ehrliches Essen, das glücklich macht.
                                    </motion.p>

                                    {/* ACTION BUTTONS ROW */}
                                    <motion.div variants={springFadeIn} className="flex flex-col sm:flex-row items-stretch gap-4 w-full mb-6 md:mb-8">
                                        {/* CALL BUTTON */}
                                        <a
                                            href={`tel:${CONTACT_INFO.phone1}`}
                                            className="flex-1 w-full relative group overflow-hidden rounded-xl bg-sunflower border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-300 ease-out flex flex-col justify-center"
                                        >
                                            <div className="relative px-8 py-5 flex items-center justify-center gap-3">
                                                <Phone size={24} className="text-dark-900 fill-dark-900 transition-transform duration-300 group-hover:scale-110" />
                                                <span className="font-marker text-dark-900 text-2xl tracking-wide uppercase">Anrufen</span>
                                            </div>
                                        </a>

                                        {/* ANFAHRT BUTTON */}
                                        <a
                                            href={CONTACT_INFO.mapsLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 w-full bg-white text-dark-900 px-8 py-5 rounded-xl font-marker uppercase text-2xl border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] flex items-center justify-center gap-3 hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-300 ease-out"
                                        >
                                            <Navigation size={24} className="text-dark-900" />
                                            <span>Anfahrt</span>
                                        </a>
                                    </motion.div>

                                    {/* BOTTOM ROW: STATUS & ADDRESS */}
                                    <motion.div variants={springFadeIn} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-t border-gray-100 pt-6">
                                        {/* OPENING STATUS */}
                                        <div className={`flex items-center gap-3 px-4 py-2 rounded-xl border-2 border-dark-900 transition-colors duration-500 ${shopStatus.isOpen ? 'bg-green-100' : 'bg-red-100'
                                            }`}>
                                            <div className={`w-3 h-3 rounded-full ${shopStatus.isOpen ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                                            <div className="flex flex-col">
                                                <span className={`font-bold font-marker uppercase tracking-wider text-base leading-none ${shopStatus.isOpen ? 'text-green-800' : 'text-red-800'}`}>
                                                    {shopStatus.message}
                                                </span>
                                                <span className="text-dark-900/70 text-xs font-bold font-body">
                                                    {shopStatus.details}
                                                </span>
                                            </div>
                                        </div>

                                        {/* ADDRESS LINK */}
                                        <a
                                            href={CONTACT_INFO.mapsLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group cursor-pointer flex items-center gap-2 px-2"
                                        >
                                            <MapPin size={20} className="text-dark-900 group-hover:text-sunflower transition-colors" />
                                            <span className="text-dark-900 font-bold font-marker uppercase text-lg decoration-2 decoration-sunflower/30 underline-offset-4 underline group-hover:decoration-sunflower transition-all">
                                                Plantagenweg 97
                                            </span>
                                        </a>
                                    </motion.div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Right: Hero Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ type: "spring" as any, stiffness: 100, damping: 25, delay: 0.2 }}
                            className="order-1 lg:order-2 h-[350px] md:h-[550px] lg:h-auto w-full relative group"
                        >
                            <div className="w-full h-full rounded-[2rem] overflow-hidden border-2 border-dark-900 shadow-[6px_6px_0px_#1a1a1a] relative bg-dark-900 select-none will-change-transform transform-gpu">
                                <img
                                    src={heroImage}
                                    className="w-full h-full object-cover object-center opacity-90 transition-transform duration-[2s] ease-out group-hover:scale-105 pointer-events-none"
                                    alt="Plantagengrill Hähnchen"
                                    loading="eager"
                                    draggable={false}
                                    onContextMenu={(e) => e.preventDefault()}
                                />

                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5, type: "spring" as any, stiffness: 200, damping: 20 }}
                                    className="absolute top-8 left-8 z-20"
                                >
                                    <div className="inline-flex items-center gap-3 bg-white px-4 py-2 rounded-lg border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] transform -rotate-3">
                                        <Flame size={24} className="fill-sunflower text-dark-900 animate-pulse" />
                                        <div className="font-marker uppercase text-dark-900 text-xl leading-none pt-1">Frisch vom Grill</div>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6, type: "spring" as any, stiffness: 200, damping: 20 }}
                                    className="absolute bottom-8 right-8 z-20"
                                >
                                    <div className="inline-flex items-center gap-3 bg-sunflower px-5 py-3 rounded-lg border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] transform rotate-2">
                                        <div className="text-dark-900 font-marker text-3xl animate-bounce" style={{ animationDuration: '3s' }}>45+</div>
                                        <div className="font-marker text-dark-900 text-sm uppercase leading-tight">
                                            Jahre<br />Erfahrung
                                        </div>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* --- SCROLL IMAGE SEQUENCE INTEGRATION --- */}
            <section className="py-8 md:py-16 bg-white/50 backdrop-blur-sm -my-8 z-10 relative">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-8">
                        <p className="font-marker text-xl uppercase text-dark-900/50">Ein Blick in unsere Küche</p>
                    </div>
                    <ScrollImageSequence
                        images={sequenceImages}
                        containerHeight="500px"
                        scrollLength={1500}
                        className="rounded-[2.5rem] border-2 border-dark-900 shadow-[6px_6px_0px_#1a1a1a]"
                    />
                </div>
            </section>

            {/* FEATURES */}
            <section className="py-16 md:py-24 relative z-10">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: "🍗", title: "Täglich Frisch", desc: "Unser Hähnchen wird jeden Morgen frisch geliefert." },
                            { icon: "🥣", title: "Hausgemacht", desc: "Saucen nach Familienrezept. Ohne Kompromisse." },
                            { icon: "⚡", title: "Heiß & Schnell", desc: "Perfekt für die Mittagspause oder den großen Hunger." }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-10%" }}
                                transition={{
                                    delay: i * 0.1,
                                    type: "spring" as any,
                                    stiffness: 150,
                                    damping: 20
                                }}
                                className="bg-white p-8 rounded-[2rem] text-center border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] hover:translate-y-[-4px] transition-transform duration-300 group will-change-transform"
                            >
                                <div className="text-4xl mb-4 bg-sunflower w-16 h-16 rounded-full border-2 border-dark-900 flex items-center justify-center mx-auto shadow-sm group-hover:scale-110 transition-transform duration-300">
                                    <span className="group-hover:animate-float-organic inline-block will-change-transform">{feature.icon}</span>
                                </div>
                                <h3 className="font-marker text-2xl uppercase mb-2 text-dark-900">{feature.title}</h3>
                                <p className="text-dark-900 font-medium">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* REVIEWS CAROUSEL - INFINITE LOOP "DAUERSCHLEIFE" */}
            <section className="py-16 md:py-20 relative overflow-hidden z-10">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="text-center mb-12 relative" ref={headlineRef}>
                        <motion.h2
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ type: "spring" as any, stiffness: 200, damping: 20 }}
                            className="font-marker text-comic-stroke text-5xl md:text-6xl text-sunflower mb-2 transform -rotate-1 uppercase flex flex-col md:flex-row md:flex-wrap justify-center items-center gap-y-2 md:gap-x-2 w-full"
                        >
                            <span className="mb-1 md:mb-0">GÄSTE</span>

                            {/* The wrapper div gets layout prop to handle width changes smoothly on all devices */}
                            {/* Added transform-gpu for mobile smoothness */}
                            <motion.div
                                layout
                                transition={layoutTransitionConfig}
                                className="flex flex-col md:flex-row items-center gap-y-2 md:gap-x-2 max-w-full p-2 transform-gpu"
                            >
                                <motion.span
                                    className="inline-block mx-2 text-sunflower drop-shadow-sm break-words break-all max-w-[90vw] md:max-w-none text-center"
                                    layout
                                    transition={layoutTransitionConfig}
                                >
                                    {loveText}
                                </motion.span>
                                <motion.span
                                    layout
                                    transition={layoutTransitionConfig}
                                    className="pr-2"
                                >
                                    UNS
                                </motion.span>
                            </motion.div>
                        </motion.h2>

                        {/* Controls */}
                        <div className="flex justify-center gap-4 mt-6">
                            <button onClick={handlePrev} className="p-2 bg-white rounded-full border-2 border-dark-900 shadow-[2px_2px_0px_#1a1a1a] hover:bg-gold-50 active:translate-y-1 transition-all z-20 relative">
                                <ArrowLeft size={20} />
                            </button>
                            <button onClick={handleNext} className="p-2 bg-white rounded-full border-2 border-dark-900 shadow-[2px_2px_0px_#1a1a1a] hover:bg-gold-50 active:translate-y-1 transition-all z-20 relative">
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>

                    {/* INFINITE SLIDER CONTAINER */}
                    <div
                        className="relative w-full overflow-hidden py-10 min-h-[340px]"
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                    >
                        <motion.div
                            className="flex w-full will-change-transform"
                            animate={{ x: `-${currentIndex * (100 / itemsPerView)}%` }}
                            transition={{
                                duration: isTransitioning ? 1.6 : 0,
                                ease: [0.19, 1, 0.22, 1]
                            }}
                            onAnimationComplete={handleAnimationComplete}
                        >
                            {extendedReviews.map((review, i) => (
                                <div
                                    key={i}
                                    style={{ width: `${100 / itemsPerView}%` }}
                                    className="flex-shrink-0 px-2 md:px-4"
                                >
                                    <div className="bg-white p-6 md:p-10 rounded-[2rem] relative flex flex-col h-full border-2 border-dark-900 shadow-[6px_6px_0px_#1a1a1a] min-h-[280px] md:min-h-[320px] select-none transform-gpu transition-transform hover:-translate-y-2">
                                        <Quote className="absolute top-6 right-6 text-gold-200" size={32} />
                                        <div className="flex gap-1 mb-4">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} size={18} className="text-sunflower fill-sunflower" style={{ filter: 'drop-shadow(1px 1px 0px #1a1a1a)' }} />
                                            ))}
                                        </div>
                                        <p className="text-dark-900 font-bold font-body text-lg md:text-2xl mb-6 leading-relaxed relative z-10 flex-grow">
                                            "{review.text}"
                                        </p>
                                        <div className="flex items-center gap-3 mt-auto border-t border-gray-100 pt-4">
                                            <div className="w-10 h-10 md:w-12 md:h-12 bg-dark-900 rounded-full flex items-center justify-center text-sunflower font-marker text-lg border-2 border-dark-900">
                                                {review.initial}
                                            </div>
                                            <span className="font-marker text-lg md:text-xl text-dark-900 uppercase tracking-wide">{review.name}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    <div className="mt-4 text-center">
                        <a
                            href="https://maps.app.goo.gl/SXQ9sko4bSJStna88?g_st=ipc"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-dark-900 font-marker uppercase text-lg md:text-xl bg-white px-6 py-3 rounded-xl shadow-[4px_4px_0px_#1a1a1a] border-2 border-dark-900 hover:bg-sunflower transition-colors"
                        >
                            <Star size={20} className="text-dark-900 fill-dark-900" />
                            4 Sterne auf Google Maps
                        </a>
                    </div>
                </div>
            </section>

            {/* MINI-GAME TEASER */}
            <section className="py-12 relative z-10 w-full bg-sunflower/90 border-y-2 border-dark-900">
                <div className="max-w-4xl mx-auto px-6 text-center">
                    <div className="inline-flex items-center justify-center p-4 bg-white rounded-full border-2 border-dark-900 shadow-[3px_3px_0px_#1a1a1a] mb-6 animate-bounce">
                        <Gamepad2 size={32} className="text-dark-900" />
                    </div>
                    <h3 className="font-marker text-3xl md:text-5xl uppercase text-dark-900 mb-4">Wartezeit überbrücken?</h3>
                    <p className="text-dark-900 text-lg font-bold mb-8 max-w-lg mx-auto">
                        Langeweile beim Warten? Spiel unser Mini-Game und knack den Highscore!
                    </p>
                    <button
                        onClick={() => onNavigate('menu')}
                        className="bg-white text-dark-900 px-8 py-3 rounded-xl font-marker uppercase text-xl border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] hover:bg-dark-900 hover:text-white transition-all transform hover:-translate-y-1"
                    >
                        Jetzt Spielen
                    </button>
                </div>
            </section>

            {/* POPULAR MENU SECTION */}
            <MenuSection onNavigate={onNavigate} />

            {/* BIG BURGER TEASER */}
            <section className="py-12 md:py-24 z-10 relative">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring" as any, stiffness: 100, damping: 20 }}
                        className="relative rounded-[2rem] overflow-hidden h-[400px] md:h-[500px] shadow-[8px_8px_0px_#1a1a1a] group bg-dark-900 border-2 border-dark-900 select-none will-change-transform transform-gpu"
                    >
                        <img
                            src={hungerImage}
                            alt="Delicious Burger"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[3000ms] ease-out group-hover:scale-105 opacity-90 pointer-events-none"
                            loading="lazy"
                            decoding="async"
                            draggable={false}
                            onContextMenu={(e) => e.preventDefault()}
                        />

                        <div className="absolute bottom-0 left-0 p-8 md:p-16 max-w-2xl">
                            <h2 className="font-marker text-comic-stroke text-5xl md:text-7xl text-sunflower mb-6 transform -rotate-2">
                                Hunger bekommen?
                            </h2>
                            <button
                                onClick={() => onNavigate('menu')}
                                className="bg-sunflower text-dark-900 px-8 py-4 rounded-xl font-marker uppercase text-2xl border-2 border-dark-900 shadow-[4px_4px_0px_#1a1a1a] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200"
                            >
                                Zur Speisekarte
                            </button>
                        </div>
                    </motion.div>
                </div>
            </section>

        </div>
    );
};