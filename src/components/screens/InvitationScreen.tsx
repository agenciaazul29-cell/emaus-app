import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, Heart, Sparkles, ExternalLink, CheckCircle } from "lucide-react";
import { Butterfly } from "../Butterfly";

interface InvitationScreenProps {
  onBack: () => void;
}

export function InvitationScreen({ onBack }: InvitationScreenProps) {
  const [inscribed, setInscribed] = useState(false);

  const handleInscribe = () => {
    window.open("https://forms.gle/c5MVLWQxhibxZDhp8", "_blank");
    setInscribed(true);
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden bg-emaus-beige">
      <Butterfly color="lila" initialX={50} initialY={100} />
      <Butterfly color="gold" initialX={300} initialY={150} />
      <Butterfly color="lila" initialX={200} initialY={600} />
      <Butterfly color="gold" initialX={20} initialY={400} />

      {/* Hero Image Section */}
      <div className="relative h-[45vh] w-full overflow-hidden bg-[#f9c144]/10">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2 }}
          className="w-full h-full flex items-center justify-center p-4"
        >
          <img
            src="https://i.pinimg.com/736x/60/c8/1e/60c81e76643210f52621430030018.jpg"
            alt="Jesús sonriente con mano extendida"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
        </motion.div>
        
        {/* Animated Butterflies over image */}
        <div className="absolute inset-0 pointer-events-none">
          <Butterfly color="gold" initialX={100} initialY={100} size={15} />
          <Butterfly color="lila" initialX={250} initialY={50} size={12} />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-emaus-beige via-transparent to-transparent" />
        
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="absolute top-6 left-6 p-2 rounded-full bg-white/80 backdrop-blur-md shadow-lg z-20"
        >
          <ChevronLeft className="w-6 h-6 text-emaus-text" />
        </motion.button>
      </div>

      {/* Content Section */}
      <div className="flex-1 flex flex-col p-8 md:p-12 -mt-12 bg-white rounded-t-[40px] relative z-10 shadow-2xl border-t border-emaus-gold/10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-xl mx-auto text-center w-full"
        >
          <div className="logo-text text-[14px] tracking-[2px] uppercase text-emaus-gold font-serif mb-4">
            Emaús Mujeres
          </div>

          <AnimatePresence mode="wait">
            {!inscribed ? (
              <motion.div
                key="invite-content"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
              >
                <h2 className="text-3xl font-serif font-bold text-emaus-lilac mb-6 leading-tight italic">
                  “Quiero que seas el canal por donde mi gracia llegue a otros corazones heridos.”
                </h2>
                
                <div className="bg-emaus-lilac text-white p-6 rounded-3xl shadow-xl mb-8 border border-white/20">
                  <div className="text-[10px] uppercase tracking-[2px] mb-2 opacity-80 font-bold font-sans">VIII Retiro Emaús Mujeres</div>
                  <div className="font-serif text-2xl mb-3 italic">"Te espero con los brazos abiertos"</div>
                  <p className="text-sm leading-relaxed opacity-90 font-serif">
                    Mi niña, no tengas miedo de decirme que sí. Mi gracia basta para ti y mi poder se perfecciona en tu fragilidad. 
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleInscribe}
                  className="w-full bg-emaus-lilac text-white py-4.5 rounded-full font-bold text-[16px] shadow-[0_10px_20px_rgba(157,123,176,0.3)] transition-all flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-5 h-5" />
                  RELLENAR FORMULARIO DE SERVICIO
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                key="thanks-content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-10"
              >
                <div className="mb-6 flex justify-center">
                  <CheckCircle className="w-20 h-20 text-emaus-lilac animate-pulse" />
                </div>
                <h3 className="text-3xl font-serif font-bold text-emaus-lilac mb-4 italic">
                  ¡Gracias por tu SÍ al Señor!
                </h3>
                <p className="text-lg text-emaus-text font-serif leading-relaxed mb-6">
                  "Tu entrega es el perfume que consuela mi corazón. Prepárate, porque grandes cosas haré a través de ti."
                </p>
                <button
                  onClick={onBack}
                  className="text-emaus-gold font-bold uppercase tracking-widest text-xs underline"
                >
                  Volver al inicio
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          
          <div className="text-center mt-10 text-[11px] text-emaus-gold font-bold tracking-[1px] uppercase">
            San Francisco de Asís
          </div>
        </motion.div>
      </div>
    </div>
  );
}
