import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {isVisible && (
        <motion.div
          key="splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-[#FBF4EA] flex flex-col items-center justify-center px-6 text-center overflow-hidden select-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(194, 89, 63, 0.03) 0px, rgba(194, 89, 63, 0.03) 1px, transparent 1px, transparent 6px), repeating-linear-gradient(90deg, rgba(243, 183, 56, 0.035) 0px, rgba(243, 183, 56, 0.035) 1px, transparent 1px, transparent 6px)'
          }}
        >
          {/* Outer Handcrafted Borders */}
          <div className="fixed inset-y-0 left-0 w-3 sm:w-5 handcrafted-side-border border-r border-artisan-clay/35 pointer-events-none" />
          <div className="fixed inset-y-0 right-0 w-3 sm:w-5 handcrafted-side-border border-l border-artisan-clay/35 pointer-events-none" />
          <div className="fixed top-0 inset-x-0 handcrafted-horizontal-border pointer-events-none" />
          <div className="fixed bottom-0 inset-x-0 handcrafted-pompom-border bg-[#FFF4E4] pointer-events-none" />

          {/* Skip Button */}
          <button
            type="button"
            onClick={handleDismiss}
            className="absolute top-6 right-5 sm:top-8 sm:right-10 inline-flex items-center gap-1.5 bg-white/90 hover:bg-white text-artisan-navy hover:text-artisan-rani border border-artisan-sand px-3.5 py-1.5 rounded-full text-xs font-bold shadow-xs transition"
          >
            <span>Enter Store</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Center Handcrafted Hoop & Brand Welcome */}
          <div className="max-w-xl mx-auto space-y-6 relative z-10">
            {/* Animated Wooden Embroidery Hoop */}
            <motion.div
              initial={{ scale: 0.7, opacity: 0, rotate: -10 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.65, type: 'spring', bounce: 0.35 }}
              className="relative mx-auto w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-[#FFFDF8] embroidery-hoop flex items-center justify-center"
            >
              {/* Animated Stitched Inner Ring */}
              <motion.svg
                viewBox="0 0 100 100"
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-1.5 w-[calc(100%-12px)] h-[calc(100%-12px)] text-artisan-rani"
              >
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeDasharray="6 5"
                  initial={{ strokeDashoffset: 80 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.6, ease: 'easeInOut' }}
                />
              </motion.svg>

              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-artisan-rani via-artisan-pink to-artisan-mango flex items-center justify-center text-white shadow-lg"
              >
                <span className="text-3xl sm:text-4xl">🧵</span>
              </motion.div>
            </motion.div>

            {/* Brand Title */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
              className="space-y-2"
            >
              <div className="inline-flex items-center gap-1.5 fabric-tag px-3.5 py-1 rounded-full text-[11px] font-bold">
                <Sparkles className="w-3.5 h-3.5 text-artisan-mango fill-artisan-mango" />
                <span>Embroide X Cushion</span>
              </div>

              <h1 className="font-serif font-black text-2xl sm:text-4xl md:text-5xl text-artisan-navy leading-tight">
                Welcome to the World of{' '}
                <span className="block text-artisan-rani font-display italic mt-1">
                  Handcrafts &amp; Embroidery
                </span>
              </h1>

              <p className="font-handwriting text-xl sm:text-2xl text-artisan-terracotta font-bold pt-1">
                Pure cotton cushions, bedsheets, sofa, table &amp; fridge covers — stitched with love
              </p>
            </motion.div>

            {/* Running Stitch Progress Thread */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="max-w-xs mx-auto pt-2 space-y-2"
            >
              <div className="w-full h-2 rounded-full bg-[#EADBC8] overflow-hidden p-0.5 border border-artisan-clay/25">
                <motion.div
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 2.1, ease: 'easeInOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-artisan-rani via-artisan-pink to-artisan-mango"
                />
              </div>
              <p className="text-[11px] font-semibold tracking-wider uppercase text-artisan-clay">
                🪡 Threading your handcrafted experience...
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
