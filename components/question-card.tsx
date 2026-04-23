"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown } from "lucide-react";

interface QuestionCardProps {
  question: string;
  index: number;
}

export function QuestionCard({ question, index }: QuestionCardProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 + 0.5 }}
      className="w-full"
    >
      <button
        onClick={() => setIsRevealed(!isRevealed)}
        className="w-full group"
      >
        <div
          className={`
            relative overflow-hidden rounded-xl border-2 transition-all duration-500
            ${isRevealed 
              ? "border-[#0ea5e9] bg-gradient-to-br from-[#0ea5e9]/20 to-[#0ea5e9]/5" 
              : "border-[#1e3a5f] bg-[#0f1f3d]/80 hover:border-[#0ea5e9]/50 hover:bg-[#0f1f3d]"
            }
          `}
        >
          {/* Card header - always visible */}
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div
                className={`
                  flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-500
                  ${isRevealed 
                    ? "bg-[#0ea5e9] text-white" 
                    : "bg-[#1e3a5f] text-[#0ea5e9] group-hover:bg-[#0ea5e9]/20"
                  }
                `}
              >
                <HelpCircle className="w-5 h-5" />
              </div>
              <span
                className={`
                  text-sm font-medium transition-colors duration-300
                  ${isRevealed ? "text-[#0ea5e9]" : "text-[#94a3b8] group-hover:text-white"}
                `}
              >
                {isRevealed ? "Pregunta para reflexionar" : "Toca para revelar la pregunta"}
              </span>
            </div>
            <motion.div
              animate={{ rotate: isRevealed ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown
                className={`w-5 h-5 transition-colors duration-300 ${
                  isRevealed ? "text-[#0ea5e9]" : "text-[#94a3b8]"
                }`}
              />
            </motion.div>
          </div>

          {/* Question content - revealed on click */}
          <AnimatePresence>
            {isRevealed && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-0">
                  <div className="h-px bg-gradient-to-r from-transparent via-[#0ea5e9]/30 to-transparent mb-4" />
                  <p className="text-lg text-white font-medium leading-relaxed">
                    {question}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Decorative gradient line at bottom when closed */}
          {!isRevealed && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#0ea5e9]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          )}
        </div>
      </button>
    </motion.div>
  );
}
