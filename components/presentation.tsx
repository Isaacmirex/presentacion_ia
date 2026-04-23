"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { slidesData } from "@/lib/slides-data";
import { PresentationHeader } from "./presentation-header";
import { SlideContent } from "./slide-content";
import { SlideNavigation } from "./slide-navigation";
import { PasswordScreen } from "./password-screen";

export function Presentation() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const goToSlide = useCallback((index: number) => {
    setDirection(index > currentSlide ? 1 : -1);
    setCurrentSlide(index);
  }, [currentSlide]);

  const nextSlide = useCallback(() => {
    if (currentSlide < slidesData.length - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const previousSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isAuthenticated) return;
      
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        previousSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, previousSlide, isAuthenticated]);

  if (!isAuthenticated) {
    return <PasswordScreen onSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#0a1628] relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0ea5e9]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#e63946]/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #0ea5e9 1px, transparent 1px),
              linear-gradient(to bottom, #0ea5e9 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px"
          }}
        />

        {/* Geometric shapes */}
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 right-20 w-40 h-40"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full opacity-10">
            <polygon
              points="50,5 95,25 95,75 50,95 5,75 5,25"
              fill="none"
              stroke="#0ea5e9"
              strokeWidth="1"
            />
          </svg>
        </motion.div>

        {/* Sun-like accent (matching the LIDSUS design) */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/3 right-10 opacity-20"
        >
          <svg width="120" height="120" viewBox="0 0 120 120">
            {Array.from({ length: 12 }).map((_, i) => (
              <rect
                key={i}
                x="55"
                y="0"
                width="10"
                height="30"
                rx="5"
                fill="#e63946"
                transform={`rotate(${i * 30} 60 60)`}
              />
            ))}
          </svg>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 min-h-screen flex flex-col">
        <PresentationHeader />

        {/* Slide Content Area */}
        <div className="flex-1 py-8 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <SlideContent
              key={currentSlide}
              slide={slidesData[currentSlide]}
              isActive={true}
            />
          </AnimatePresence>
        </div>

        {/* Navigation Footer */}
        <div className="py-6 border-t border-[#1e3a5f]/50">
          <SlideNavigation
            currentSlide={currentSlide}
            totalSlides={slidesData.length}
            onPrevious={previousSlide}
            onNext={nextSlide}
            onGoToSlide={goToSlide}
          />
          
          {/* Keyboard hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center text-sm text-[#94a3b8] mt-4"
          >
            Usa las teclas <kbd className="px-2 py-1 mx-1 rounded bg-[#1e3a5f] text-[#0ea5e9] font-mono text-xs">←</kbd> 
            <kbd className="px-2 py-1 mx-1 rounded bg-[#1e3a5f] text-[#0ea5e9] font-mono text-xs">→</kbd> 
            para navegar
          </motion.p>
        </div>
      </div>
    </div>
  );
}
