import React, { useState, useEffect } from 'react';
import { Page } from '../App';
import { Menu as MenuIcon, X, Phone, Navigation } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const { scrollY } = useScroll();

  // Trigger Zoom pulse whenever the page changes
  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 600);
    return () => clearTimeout(timer);
  }, [currentPage]);

  // Optimized Scroll Detection with smoother threshold
  useMotionValueEvent(scrollY, "change", (latest) => {
    const isScrolled = latest > 50;
    if (isScrolled !== scrolled) {
      setScrolled(isScrolled);
    }
  });

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const navItems: { label: string; value: Page }[] = [
    { label: 'Start', value: 'home' },
    { label: 'Menü', value: 'menu' },
    { label: 'Über Uns', value: 'about' },
    { label: 'Kontakt', value: 'contact' },
  ];

  // Variants for the mobile menu - Optimized for maximum smoothness
  const menuVariants = {
    closed: {
      opacity: 0,
      scale: 1.05,
      transition: {
        duration: 0.4,
        ease: [0.32, 0, 0.67, 0] as any,
      }
    },
    open: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as any, // Liquid ease-out
        staggerChildren: 0.06,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, y: 30, scale: 0.9 },
    open: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as any,
        stiffness: 120,
        damping: 18,
        mass: 0.8
      }
    }
  };

  return (
    <>
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-2 md:pt-6 px-4 pointer-events-none">
      <motion.div
        initial={false}
        animate={scrolled ? "scrolled" : "top"}
        variants={{
            top: {
                width: "100%",
                maxWidth: "80rem",
                paddingTop: "0.75rem",
                paddingBottom: "0.75rem",
                backgroundColor: "rgba(255, 255, 255, 0.8)",
                borderColor: "rgba(255, 255, 255, 0)",
                backdropFilter: "blur(0px)",
                boxShadow: "0 0 0 0 rgba(0, 0, 0, 0)"
            },
            scrolled: {
                width: "100%",
                maxWidth: "80rem",
                paddingTop: "0.5rem",
                paddingBottom: "0.5rem",
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                borderColor: "rgba(243, 244, 246, 1)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 10px 40px -10px rgba(0, 0, 0, 0.08)"
            }
        }}
        transition={{
            type: "spring" as any,
            stiffness: 120, // Slightly softer spring
            damping: 20,
            mass: 1
        }}
        className="rounded-full pointer-events-auto border will-change-transform transform-gpu"
      >
        {/* Increased padding-x (px-6 md:px-12) to push content inward away from edges */}
        <div className="px-6 md:px-12 flex justify-between items-center h-12 md:h-14 lg:h-16">

          <button
            className="text-left relative z-[60] focus:outline-none group pointer-events-auto"
            onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          >
            <motion.div
                animate={{
                    scale: isAnimating
                        ? (scrolled ? [0.9, 1.02, 0.9] : [1, 1.1, 1])
                        : (scrolled ? 0.9 : 1),
                    originX: 0.5,
                }}
                transition={{
                    type: "spring" as any,
                    stiffness: 300,
                    damping: 15
                }}
                className="font-marker uppercase leading-none text-comic-stroke text-sunflower tracking-wide text-2xl md:text-3xl will-change-transform origin-left"
            >
               PlantagenGrill
            </motion.div>
          </button>

          <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-gray-100/50 p-1.5 rounded-full">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onNavigate(item.value)}
                className={`px-4 lg:px-6 py-2 rounded-full text-sm font-bold transition-all duration-500 ease-out relative ${
                  currentPage === item.value
                    ? 'text-dark-900 bg-sunflower shadow-[2px_2px_0px_#1a1a1a] border border-dark-900 transform -translate-y-[1px]'
                    : 'text-gray-500 hover:text-dark-900 hover:bg-gray-200/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex">
              <a
                  href={`tel:${CONTACT_INFO.phone1}`}
                  className="group flex items-center gap-3 bg-sunflower text-dark-900 pl-3 pr-5 py-2.5 rounded-xl shadow-[3px_3px_0px_#1a1a1a] border-2 border-dark-900 hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-500 ease-out"
              >
                  <div className="w-8 h-8 bg-dark-900 rounded-full flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12">
                      <Phone size={16} className="text-sunflower fill-sunflower" />
                  </div>
                  <span className="font-marker font-bold text-base lg:text-lg uppercase tracking-wide pt-0.5">Bestellen</span>
              </a>
          </div>

          <button
            className="md:hidden w-10 h-10 bg-white rounded-full flex items-center justify-center text-dark-900 hover:bg-gold-50 shadow-sm border border-gray-100 z-[60] transition-transform active:scale-90 pointer-events-auto"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <AnimatePresence mode='wait'>
                {mobileMenuOpen ? (
                    <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                        <X size={20} />
                    </motion.div>
                ) : (
                    <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                        <MenuIcon size={20} />
                    </motion.div>
                )}
            </AnimatePresence>
          </button>
        </div>
      </motion.div>
    </div>

    {/* EXTREMELY SMOOTH MOBILE MENU OVERLAY */}
    <AnimatePresence>
    {mobileMenuOpen && (
      <motion.div
          variants={menuVariants}
          initial="closed"
          animate="open"
          exit="closed"
          className="fixed inset-0 z-[40] bg-white flex flex-col pt-32 px-6 overflow-hidden will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 bg-gold-50/20 backdrop-blur-2xl -z-10"
        />

        <div className="flex flex-col gap-4 items-center justify-center flex-1">
          {navItems.map((item) => (
              <motion.div key={item.value} variants={itemVariants} className="w-full flex justify-center">
                <button
                    onClick={() => {
                        onNavigate(item.value);
                        setMobileMenuOpen(false);
                    }}
                    /* Added px-6 to ensure 't' in Start is never clipped by overflow-hidden */
                    className={`text-5xl md:text-6xl font-marker font-bold transition-transform active:scale-95 px-6 py-2 uppercase will-change-transform ${
                        currentPage === item.value ? 'text-sunflower text-comic-stroke' : 'text-dark-900'
                    }`}
                >
                    {item.label}
                </button>
              </motion.div>
          ))}

          <motion.div
            variants={itemVariants}
            className="w-full max-w-xs mt-10 flex flex-col gap-4"
          >
              <a
                  href={CONTACT_INFO.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-4 bg-white text-dark-900 px-8 py-5 rounded-2xl border-2 border-dark-900 font-marker text-xl shadow-[6px_6px_0px_#1a1a1a] w-full active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
              >
                  <div className="w-10 h-10 bg-gold-100 rounded-full flex items-center justify-center border-2 border-dark-900">
                      <Navigation size={20} className="text-dark-900" />
                  </div>
                  ROUTE
              </a>

              <a
                  href={`tel:${CONTACT_INFO.phone1}`}
                  className="flex items-center justify-center gap-4 bg-sunflower text-dark-900 px-8 py-5 rounded-2xl border-2 border-dark-900 font-marker text-xl shadow-[6px_6px_0px_#1a1a1a] w-full active:shadow-none active:translate-x-[2px] active:translate-y-[2px] transition-all"
              >
                  <div className="w-10 h-10 bg-dark-900 rounded-full flex items-center justify-center">
                      <Phone size={20} className="text-sunflower fill-sunflower" />
                  </div>
                  ANRUFEN
              </a>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="py-10 text-center text-gray-400 font-bold text-xs uppercase tracking-[0.2em] opacity-60"
        >
          Plantagenweg 97 • Detmold
        </motion.div>
      </motion.div>
    )}
    </AnimatePresence>
    </>
  );
};