"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  User,
  Brain,
  Code,
  Sparkles,
  TrendingUp,
  Users,
  Bot,
  Layers,
  Terminal,
  Rocket,
  MessageCircle,
  CheckCircle2,
  Lightbulb,
  AlertTriangle,
  Calendar,
  Clock
} from "lucide-react";
import type { Slide } from "@/lib/slides-data";
import { agendaData } from "@/lib/slides-data";
import { QuestionCard } from "./question-card";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  User,
  Brain,
  Code,
  Sparkles,
  TrendingUp,
  Users,
  Bot,
  Layers,
  Terminal,
  Rocket,
  MessageCircle,
  Calendar
};

interface SlideContentProps {
  slide: Slide;
  isActive: boolean;
}

export function SlideContent({ slide, isActive }: SlideContentProps) {
  const Icon = slide.icon ? iconMap[slide.icon] : null;
  const hasPresenterImage = slide.presenterImage && slide.id === 1;

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : 100 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="w-full h-full flex flex-col"
    >
      {/* Slide Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          {hasPresenterImage ? (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#0ea5e9] shadow-lg shadow-[#0ea5e9]/25"
            >
              <Image
                src={slide.presenterImage!}
                alt="Ing. Lenin Isaac Romero Romo"
                fill
                className="object-cover object-top"
              />
            </motion.div>
          ) : Icon && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0ea5e9] to-[#0ea5e9]/60 shadow-lg shadow-[#0ea5e9]/25"
            >
              <Icon className="w-8 h-8 text-white" />
            </motion.div>
          )}
          <div>
            <motion.span
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[#0ea5e9] text-sm font-semibold tracking-wider uppercase"
            >
              {slide.id === 0 ? "Agenda" : `Slide ${slide.id} de 11`}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-white text-balance"
            >
              {slide.title}
            </motion.h2>
          </div>
        </div>
        {slide.subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-[#0ea5e9] font-medium ml-0 md:ml-24"
          >
            {slide.subtitle}
          </motion.p>
        )}
      </div>

      {/* Factoids Section - Did You Know */}
      {slide.factoids && slide.factoids.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mb-6"
        >
          <div className="flex flex-wrap gap-3">
            {slide.factoids.map((fact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#e63946]/10 border border-[#e63946]/30"
              >
                <Lightbulb className="w-4 h-4 text-[#e63946] flex-shrink-0" />
                <span className="text-sm text-white/90 font-medium">{fact}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Agenda Section - Only for agenda slide */}
      {slide.isAgenda && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {agendaData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#0f1f3d]/80 border border-[#1e3a5f] hover:border-[#0ea5e9]/50 transition-all duration-300 group"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-[#0ea5e9]/10 border border-[#0ea5e9]/30 group-hover:bg-[#0ea5e9]/20 transition-colors">
                  <Clock className="w-5 h-5 text-[#0ea5e9]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[#0ea5e9] font-bold text-sm">{item.time}</span>
                    <span className="text-[#94a3b8] text-xs">({item.duration})</span>
                  </div>
                  <p className="text-white text-sm font-medium truncate">{item.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Content Grid */}
      <div className="grid lg:grid-cols-2 gap-6 flex-1 overflow-y-auto">
        {/* Main Content */}
        <div className="space-y-3">
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-base font-semibold text-[#94a3b8] uppercase tracking-wide flex items-center gap-2"
          >
            <AlertTriangle className="w-4 h-4 text-[#f97316]" />
            {slide.isAgenda ? "Sobre esta Masterclass" : "Puntos Clave"}
          </motion.h3>
          <div className="space-y-2">
            {slide.content.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex items-start gap-3 p-3 rounded-xl bg-[#0f1f3d]/60 border border-[#1e3a5f] hover:border-[#0ea5e9]/30 transition-colors duration-300"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0ea5e9] mt-0.5 flex-shrink-0" />
                <p className="text-white/90 leading-relaxed text-sm md:text-base">{point}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Questions Section */}
        <div className="space-y-3">
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-base font-semibold text-[#e63946] uppercase tracking-wide flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-[#e63946] animate-pulse" />
            Toca para revelar
          </motion.h3>
          <div className="space-y-2">
            {slide.questions.map((q, index) => (
              <QuestionCard
                key={q.id}
                question={q.question}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
