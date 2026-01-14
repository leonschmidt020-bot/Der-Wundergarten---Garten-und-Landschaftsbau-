import React from 'react';
import { Utensils, Flame, Drumstick, Coffee, Wheat, Beef } from 'lucide-react';

export const BackgroundPattern: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#fdfbf7]">

      {/*
          TEXTURE OVERLAY
          Adds a rough "paper/noise" texture to the entire background
      */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
        }}
      />

      {/* VIGNETTE for depth */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
            background: 'radial-gradient(circle at center, transparent 50%, rgba(62, 44, 30, 0.08) 100%)'
        }}
      />

      {/*
         ANIMATED BACKGROUND ICONS
         Using CSS animations (defined in index.html) for maximum performance (GPU).
         Added 'will-change-transform' to force layer promotion.
      */}

      {/* Top Left - Drumstick (Floating Slow) */}
      <div className="absolute top-10 left-4 text-dark-900 opacity-[0.04] animate-float-organic will-change-transform mix-blend-multiply">
        <Drumstick size={120} strokeWidth={1.5} />
      </div>

      {/* Top Right - Flame (Pulsing & Floating Reverse) */}
      <div className="absolute top-20 right-8 text-curry-500 opacity-[0.04] animate-float-organic-reverse will-change-transform mix-blend-multiply">
        <Flame size={100} strokeWidth={1.5} />
      </div>

      {/* Middle Left - Utensils (Floating Very Slow) */}
      <div className="absolute top-[40%] left-[-20px] text-dark-900 opacity-[0.04] animate-float-organic-slow will-change-transform mix-blend-multiply" style={{ animationDelay: '1s' }}>
        <Utensils size={140} strokeWidth={1.5} />
      </div>

      {/* Middle Center-ish - Wheat (Subtle) */}
      <div className="absolute top-[30%] left-[60%] text-gold-500 opacity-[0.05] animate-pulse-soft hidden md:block will-change-transform mix-blend-multiply">
         <Wheat size={160} strokeWidth={1} />
      </div>

      {/* Middle Right - Coffee (Floating) */}
      <div className="absolute top-[55%] right-[-10px] text-bronze-900 opacity-[0.04] animate-float-organic will-change-transform mix-blend-multiply" style={{ animationDelay: '2s' }}>
        <Coffee size={100} strokeWidth={1.5} />
      </div>

      {/* Bottom Left - Beef (Slow Rotation equivalent via float) */}
      <div className="absolute bottom-32 left-10 text-curry-600 opacity-[0.04] animate-float-organic-reverse will-change-transform mix-blend-multiply" style={{ animationDelay: '0.5s' }}>
        <Beef size={90} strokeWidth={1.5} />
      </div>

      {/* Bottom Right - Drumstick (Floating) */}
      <div className="absolute bottom-10 right-4 text-dark-900 opacity-[0.04] animate-float-organic-slow will-change-transform mix-blend-multiply" style={{ animationDelay: '3s' }}>
        <Drumstick size={110} strokeWidth={1.5} />
      </div>
    </div>
  );
};