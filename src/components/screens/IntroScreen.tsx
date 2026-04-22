import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { Butterfly } from "../Butterfly";

interface IntroScreenProps {
  onStart: () => void;
}

export function IntroScreen({ onStart }: IntroScreenProps) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden sky-gradient">
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] aura z-0" />
      
      {/* Background Butterflies */}
      <Butterfly color="lila" initialX={50} initialY={600} />
      <Butterfly color="gold" initialX={300} initialY={700} />
      <Butterfly color="lila" initialX={100} initialY={800} />
      <Butterfly color="gold" initialX={250} initialY={500} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 max-w-sm w-full bg-white rounded-[40px] border-8 border-stone-800 mobile-mockup-shadow flex flex-col overflow-hidden h-[680px]"
      >
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-15 h-1 bg-stone-200 rounded-full" />
        
        <div className="px-8 pt-20 pb-10 text-center flex flex-col items-center flex-1 justify-center">
          <div className="font-serif text-sm tracking-[3px] uppercase text-emaus-gold mb-10">
            Emaús Mujeres
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="flex flex-col gap-10"
          >
            <div className="font-serif text-[42px] leading-tight italic text-emaus-lilac px-2 font-bold mb-4">
              “Cómo no amar al que dio la vida por mi”
            </div>
            
            <div className="text-2xl opacity-90 leading-relaxed px-5 text-emaus-text italic font-serif">
              "Hoy quiero hablar a tu corazón…"
            </div>
          </motion.div>
        </div>

        <div className="px-8 flex-1 flex flex-col justify-end pb-16 gap-6">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onStart}
            className="w-full py-5 rounded-full bg-emaus-lilac text-white font-bold text-[18px] shadow-[0_15px_30px_rgba(157,123,176,0.3)] transition-all uppercase tracking-wider"
          >
            Quiero escuchar a Jesús
          </motion.button>
          
          <div className="text-center mt-2.5 text-[11px] text-emaus-gold font-bold tracking-[1.5px] uppercase">
            San Francisco de Asís
          </div>
        </div>
      </motion.div>
    </div>
  );
}
