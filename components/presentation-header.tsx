"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Zap, GraduationCap, Play, Pause, RotateCcw, Clock } from "lucide-react";

import Image from "next/image";

export function PresentationHeader() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning]);

  const toggleTimer = useCallback(() => {
    setIsRunning((prev) => !prev);
  }, []);

  const resetTimer = useCallback(() => {
    setSeconds(0);
    setIsRunning(false);
  }, []);

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative z-10"
    >
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        {/* Logo and Title */}
        <div className="flex items-center gap-4">
          {/* LIDSUS Logo */}
          <div className="flex items-center">
            <Image 
              src="/LIDSUS_20.png" 
              alt="LIDSUS 20 Años" 
              width={200} 
              height={200} 
              className="h-12 w-auto object-contain"
              priority
            />
          </div>
          
          {/* Divider */}
          <div className="hidden md:block w-px h-12 bg-gradient-to-b from-transparent via-[#323C82] to-transparent" />
          
          {/* Masterclass Badge */}
          <div className="hidden md:flex flex-col">
            <span className="text-lg font-bold text-white">MASTERCLASS</span>
            <span className="text-sm text-[#E6004B] font-medium">Desarrollo con IA</span>
          </div>
        </div>

        {/* Timer and Presenter Info */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Presentation Timer */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#191E41] border border-[#323C82]">
            <Clock className="w-4 h-4 text-[#00C3DC]" />
            <span className={`font-mono text-lg font-semibold min-w-[60px] text-center ${isRunning ? 'text-[#00C3DC]' : 'text-white'}`}>
              {formatTime(seconds)}
            </span>
            <div className="flex items-center gap-1 ml-1">
              <button
                onClick={toggleTimer}
                className="p-1.5 rounded-md bg-[#323C82] hover:bg-[#00C3DC]/20 transition-colors"
                aria-label={isRunning ? "Pausar temporizador" : "Iniciar temporizador"}
              >
                {isRunning ? (
                  <Pause className="w-4 h-4 text-[#AA5AF0]" />
                ) : (
                  <Play className="w-4 h-4 text-[#00C3DC]" />
                )}
              </button>
              <button
                onClick={resetTimer}
                className="p-1.5 rounded-md bg-[#323C82] hover:bg-[#E6004B]/20 transition-colors"
                aria-label="Reiniciar temporizador"
              >
                <RotateCcw className="w-4 h-4 text-[#7D87CD] hover:text-[#E6004B]" />
              </button>
            </div>
          </div>

          {/* Presenter Info */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E6004B]/10 border border-[#E6004B]/30">
            <GraduationCap className="w-4 h-4 text-[#E6004B]" />
            <span className="text-sm text-white font-medium">Ing. Lenin Isaac Romero Romo</span>
          </div>
        </div>
      </div>

      {/* Decorative Line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#00C3DC]/50 to-transparent" />
    </motion.header>
  );
}
