import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Heart, Sparkles, ExternalLink, CheckCircle } from "lucide-react";
import { Butterfly } from "../Butterfly";

interface InvitationScreenProps {
  onBack: () => void;
}

export function InvitationScreen({ onBack }: InvitationScreenProps) {
  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden bg-emaus-beige p-6 text-center">
      <Butterfly color="lila" initialX={50} initialY={100} />
      <Butterfly color="gold" initialX={300} initialY={150} />
      <Butterfly color="lila" initialX={200} initialY={600} />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-md w-full"
      >
        <div className="mb-10 flex justify-center">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <CheckCircle className="w-24 h-24 text-emaus-lilac" />
          </motion.div>
        </div>

        <h3 className="text-[36px] font-serif font-bold text-emaus-lilac mb-8 italic leading-tight">
          ¡Gracias por tu SÍ al Señor!
        </h3>

        <div className="bg-white/80 backdrop-blur-sm p-10 rounded-[40px] shadow-xl border border-emaus-gold/10 mb-10">
          <p className="text-2xl text-emaus-text font-serif leading-relaxed italic mb-6">
            "Tu entrega es el perfume que consuela mi corazón. Prepárate, porque grandes cosas haré a través de ti."
          </p>
          <div className="w-12 h-0.5 bg-emaus-gold/30 mx-auto" />
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBack}
          className="text-emaus-gold font-bold uppercase tracking-widest text-[13px] border-b-2 border-emaus-gold pb-1"
        >
          Volver a escuchar su voz
        </motion.button>

        <div className="mt-16 text-[11px] text-emaus-gold font-bold tracking-[2px] uppercase">
          Emaús Mujeres - SFA
        </div>
      </motion.div>
    </div>
  );
}
