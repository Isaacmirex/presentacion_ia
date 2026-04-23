"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Zap, Eye, EyeOff, AlertCircle } from "lucide-react";
import Image from "next/image";

interface PasswordScreenProps {
  onSuccess: () => void;
}

const PRESENTATION_PASSWORD = "lidsus2026";

export function PasswordScreen({ onSuccess }: PasswordScreenProps) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password === PRESENTATION_PASSWORD) {
      onSuccess();
    } else {
      setError(true);
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#141428] flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00C3DC]/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#E6004B]/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4" />
        
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #00C3DC 1px, transparent 1px),
              linear-gradient(to bottom, #00C3DC 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px"
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md px-6"
      >
        <motion.div
          animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="bg-[#191E41]/80 backdrop-blur-xl border border-[#323C82] rounded-2xl p-8 shadow-2xl"
        >
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="flex justify-center mb-6">
              <Image 
                src="/LIDSUS_20.png" 
                alt="LIDSUS 20 Años" 
                width={240} 
                height={240} 
                className="h-20 w-auto object-contain"
                priority
              />
            </div>
            
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#00C3DC] to-[#00C3DC]/60 shadow-lg shadow-[#00C3DC]/25 mb-4"
            >
              <Lock className="w-8 h-8 text-white" />
            </motion.div>
            
            <h1 className="text-xl font-bold text-white mb-1">Masterclass: Desarrollo con IA</h1>
            <p className="text-[#B9C3F5] text-sm text-center">Ingresa la contraseña para acceder a la presentación</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Contraseña"
                className={`w-full px-4 py-3 pr-12 rounded-xl bg-[#323C82]/50 border ${
                  error ? "border-[#E6004B]" : "border-[#323C82]"
                } text-white placeholder-[#7D87CD] focus:outline-none focus:border-[#00C3DC] focus:ring-2 focus:ring-[#00C3DC]/20 transition-all`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7D87CD] hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-[#E6004B] text-sm"
              >
                <AlertCircle className="w-4 h-4" />
                <span>Contraseña incorrecta. Intenta de nuevo.</span>
              </motion.div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00C3DC] to-[#00C3DC]/80 text-white font-semibold hover:from-[#00C3DC]/90 hover:to-[#00C3DC]/70 transition-all shadow-lg shadow-[#00C3DC]/25 hover:shadow-[#00C3DC]/40"
            >
              Acceder a la Presentación
            </button>
          </form>

          {/* Footer */}
          <p className="text-center text-xs text-[#7D87CD] mt-6">
            Ing. Lenin Isaac Romero Romo
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
