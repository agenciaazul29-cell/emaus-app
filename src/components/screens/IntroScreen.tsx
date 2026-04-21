import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { Butterfly } from "../Butterfly";

interface IntroScreenProps {
  onChoice: (choice: "inscribed" | "not-inscribed") => void;
}

export function IntroScreen({ onChoice }: IntroScreenProps) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center overflow-hidden sky-gradient">
      <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] aura z-0" />
      
      {/* Background Butterflies */}
      <Butterfly color="lila" initialX={50} initialY={600} />
      <Butterfly color="gold" initialX={300} initialY={700} />
      <Butterfly color="lila" initialX={100} initialY={800} />
      <Butterfly color="gold" initialX={250} initialY={500} />
      <Butterfly color="lila" initialX={70} initialY={400} />
      <Butterfly color="gold" initialX={350} initialY={200} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10 max-w-sm w-full bg-white rounded-[40px] border-8 border-stone-800 mobile-mockup-shadow flex flex-col overflow-hidden h-[680px]"
      >
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-15 h-1 bg-stone-200 rounded-full" />
        
        <div className="px-6 pt-10 pb-5 text-center flex flex-col items-center">
          <div className="font-serif text-sm tracking-[2px] uppercase text-emaus-gold mb-2">
            Emaús Mujeres
          </div>
          
          {/* Animated Hug Image - User Provided @nuevotiempoperu */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-40 h-48 md:w-48 md:h-56 overflow-hidden rounded-2xl border-4 border-emaus-gold/30 shadow-lg mb-6 relative"
          >
            <img 
              src="https://i.pinimg.com/736x/8d/c7/2b/8dc72bc35a947c9276d498642057d341.jpg" 
              alt="Jesús abrazando a una mujer - Soy Amada" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
            <motion.div
              animate={{ opacity: [0, 0.5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute inset-0 bg-white/10"
            />
          </motion.div>

          <div className="font-serif text-[28px] leading-tight italic text-emaus-lilac px-2 mb-5">
            “Cómo no amar al que dio la vida por mi”
          </div>
          <div className="text-sm opacity-80 leading-relaxed px-5 text-emaus-text italic">
            Siente su abrazo hoy, hija mía. Él te ha llamado por tu nombre para ser luz en medio del mundo.
          </div>
        </div>

        <div className="px-6 flex-1 flex flex-col justify-end pb-12 gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChoice("inscribed")}
            className="w-full py-4.5 rounded-full bg-emaus-lilac text-white font-semibold text-[15px] shadow-[0_10px_20px_rgba(157,123,176,0.3)] transition-transform"
          >
            Ya me he inscrito para servir
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onChoice("not-inscribed")}
            className="w-full py-4.5 rounded-full bg-white border border-emaus-lilac text-emaus-lilac font-semibold text-[15px] transition-transform"
          >
            Aún no me he inscrito
          </motion.button>
          
          <div className="text-center mt-2.5 text-[11px] color-emaus-gold font-bold tracking-[1px] uppercase text-emaus-gold">
            San Francisco de Asís
          </div>
        </div>
      </motion.div>
    </div>
  );
}
