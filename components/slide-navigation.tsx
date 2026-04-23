"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
  onGoToSlide: (index: number) => void;
}

export function SlideNavigation({
  currentSlide,
  totalSlides,
  onPrevious,
  onNext,
  onGoToSlide
}: SlideNavigationProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      {/* Previous Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onPrevious}
        disabled={currentSlide === 0}
        className={`
          flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300
          ${currentSlide === 0
            ? "bg-[#1e3a5f]/50 text-[#94a3b8] cursor-not-allowed"
            : "bg-[#1e3a5f] text-white hover:bg-[#0ea5e9] hover:shadow-lg hover:shadow-[#0ea5e9]/25"
          }
        `}
      >
        <ChevronLeft className="w-5 h-5" />
        <span className="hidden sm:inline">Anterior</span>
      </motion.button>

      {/* Slide Indicators */}
      <div className="flex items-center gap-2 overflow-x-auto py-2 px-1 max-w-[50vw] md:max-w-none">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => onGoToSlide(index)}
            className={`
              relative flex-shrink-0 w-3 h-3 rounded-full transition-all duration-300
              ${index === currentSlide
                ? "bg-[#0ea5e9] w-8"
                : index < currentSlide
                  ? "bg-[#0ea5e9]/50 hover:bg-[#0ea5e9]/70"
                  : "bg-[#1e3a5f] hover:bg-[#1e3a5f]/70"
              }
            `}
            aria-label={index === 0 ? "Ir a Agenda" : `Ir a slide ${index}`}
          >
            {index === currentSlide && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute inset-0 rounded-full bg-[#0ea5e9]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Next Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        className={`
          flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300
          ${currentSlide === totalSlides - 1
            ? "bg-[#1e3a5f]/50 text-[#94a3b8] cursor-not-allowed"
            : "bg-[#0ea5e9] text-white hover:bg-[#0ea5e9]/80 hover:shadow-lg hover:shadow-[#0ea5e9]/25"
          }
        `}
      >
        <span className="hidden sm:inline">Siguiente</span>
        <ChevronRight className="w-5 h-5" />
      </motion.button>
    </div>
  );
}
