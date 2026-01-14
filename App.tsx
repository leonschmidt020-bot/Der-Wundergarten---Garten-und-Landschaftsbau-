import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Menu } from './pages/Menu';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { BackgroundPattern } from './components/BackgroundPattern';
import { Gimmicks } from './components/Gimmicks';
import { FritziFloatingButton } from './components/FritziFloatingButton';
import { AnimatePresence, motion } from 'framer-motion';
import Lenis from 'lenis';
import { Phone } from 'lucide-react';
import { CONTACT_INFO } from './constants';

export type Page = 'home' | 'menu' | 'about' | 'contact';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isFritziOpen, setIsFritziOpen] = useState(false);

  // Initialize Lenis Smooth Scroll with "Snappy" settings for better mobile feel
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1, // Increased from 0.075 to 0.1 for snappier/less "heavy" feel
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 2.0, // Responsive touch
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    // Immediate scroll reset
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home onNavigate={setCurrentPage} />;
      case 'menu': return <Menu />;
      case 'about': return <About />;
      case 'contact': return <Contact />;
      default: return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div id="app-background-layer" className="flex flex-col min-h-screen bg-transparent font-body text-dark-900 selection:bg-gold-100 selection:text-gold-600 relative overflow-x-hidden">

      {/* BACKGROUND LAYER */}
      <BackgroundPattern />

      {/* LIGHTWEIGHT GIMMICKS LAYER */}
      <Gimmicks />

      {/* FRITZI AI ASSISTANT */}
      <FritziFloatingButton isOpen={isFritziOpen} setIsOpen={setIsFritziOpen} />

      {/* FLOATING CALL BUTTON (VISIBLE ON ALL DEVICES NOW) */}
      <motion.a
         href={`tel:${CONTACT_INFO.phone1}`}
         initial={{ scale: 0 }}
         animate={{ scale: 1 }}
         whileHover={{ scale: 1.1, rotate: 5 }}
         whileTap={{ scale: 0.9 }}
         transition={{ type: "spring", stiffness: 300, damping: 15 }}
         className="fixed bottom-6 left-6 z-50 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center border-2 border-white shadow-[0px_4px_10px_rgba(0,0,0,0.3)] text-white will-change-transform"
         style={{ touchAction: 'manipulation' }}
      >
          <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-30"></div>
          <Phone size={24} fill="currentColor" className="relative z-10" />
      </motion.a>

      {/* MAIN CONTENT */}
      <div className="relative z-10 flex flex-col min-h-screen pointer-events-none">
          <div className="pointer-events-auto">
             <Header currentPage={currentPage} onNavigate={setCurrentPage} />
          </div>

          <main className="flex-grow pt-24 md:pt-32 pb-20 pointer-events-auto">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentPage}
                        // CRITICAL FIX FOR STICKY HEADER:
                        // Removed 'y' and 'scale' transforms. Transforms create a new stacking context
                        // which breaks position: sticky in child components (Menu.tsx).
                        // We use opacity and blur only for smooth transitions without breaking layout.
                        initial={{ opacity: 0, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, filter: 'blur(5px)', transition: { duration: 0.2 } }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="w-full"
                    >
                        {renderPage()}
                    </motion.div>
                </AnimatePresence>
          </main>

          <div className="pointer-events-auto">
             <Footer onNavigate={setCurrentPage} />
          </div>
      </div>
    </div>
  );
};

export default App;
