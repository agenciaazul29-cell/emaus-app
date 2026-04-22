import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Download, RefreshCw, ChevronLeft, Heart } from "lucide-react";
import { toPng } from "html-to-image";
import { letters, type Letter } from "../../data/letters";
import { Butterfly } from "../Butterfly";

interface LetterScreenProps {
  onBack: () => void;
  onInscribe: () => void;
}

export function LetterScreen({ onBack, onInscribe }: LetterScreenProps) {
  const [currentLetter, setCurrentLetter] = useState<Letter | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const getNewLetter = () => {
    let nextLetter: Letter;
    do {
      nextLetter = letters[Math.floor(Math.random() * letters.length)];
    } while (currentLetter && nextLetter.id === currentLetter.id);
    setCurrentLetter(nextLetter);
  };

  useEffect(() => {
    getNewLetter();
  }, []);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        backgroundColor: "#f5f2ed"
      });
      const link = document.createElement("a");
      link.download = `carta-de-jesus-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Error al descargar la imagen", err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col p-6 pb-20 overflow-hidden sky-gradient overflow-y-auto">
      <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] aura z-0" />
      
      {/* Background Decor */}
      <Butterfly color="lila" initialX={20} initialY={400} />
      <Butterfly color="gold" initialX={350} initialY={500} />
      <Butterfly color="lila" initialX={100} initialY={100} />
      <Butterfly color="gold" initialX={300} initialY={50} />

      <div className="z-10 flex items-center mb-8">
        <button
          onClick={onBack}
          className="p-2 rounded-full hover:bg-white/50 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-emaus-text" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center z-10 w-full max-w-lg mx-auto">
        <AnimatePresence mode="wait">
          {currentLetter && (
            <motion.div
              key={currentLetter.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.8 }}
              className="w-full"
            >
              <div className="text-center mb-6">
                <span className="font-serif italic text-emaus-text/60 text-lg">Cristo te habla...</span>
              </div>

              {/* THE CARD */}
              <div
                ref={cardRef}
                className="bg-white rounded-[32px] p-8 md:p-12 shadow-2xl border border-emaus-gold/20 relative overflow-hidden spirit-card-shadow mb-10"
              >
                {/* Decorative Quotes */}
                <div className="absolute top-5 left-8 font-serif text-[80px] text-emaus-gold opacity-10 pointer-events-none line-height-1">
                  “
                </div>
                
                <div className="relative z-10 mb-10 border-l-2 border-emaus-gold/30 pl-6">
                  <p className="font-serif text-[22px] md:text-[24px] text-emaus-text leading-relaxed italic font-medium">
                    {currentLetter.message}
                  </p>
                </div>

                <div className="bg-emaus-beige/30 p-6 rounded-2xl border border-dashed border-emaus-gold/40">
                  <p className="text-[12px] font-sans uppercase tracking-[2px] text-emaus-gold font-bold mb-3">
                    Mi Compromiso con Él
                  </p>
                  <p className="font-serif italic text-[18px] md:text-[20px] text-emaus-text font-semibold">
                    “{currentLetter.commitment}”
                  </p>
                </div>

                <div className="mt-10 flex justify-between items-center text-[11px] text-emaus-gold font-bold tracking-widest uppercase">
                  <span>Emaús Mujeres</span>
                  <span className="opacity-50">SFA</span>
                </div>
              </div>

              <div className="flex justify-center mb-16">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="flex items-center gap-2 text-emaus-gold font-bold text-[13px] uppercase tracking-wider border-b border-emaus-gold pb-1 disabled:opacity-50"
                >
                  <Download className="w-4 h-4" />
                  {isDownloading ? "Guardando..." : "Descargar carta"}
                </motion.button>
              </div>

              {/* MOMENTO CLAVE */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1 }}
                className="text-center px-4 mb-16"
              >
                <div className="w-12 h-0.5 bg-emaus-gold/30 mx-auto mb-8" />
                <h3 className="text-[32px] md:text-[40px] font-serif font-bold text-emaus-lilac leading-tight italic mb-12">
                  "Ahora que has escuchado mi voz… ¿me permitirías usarte?"
                </h3>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onInscribe}
                  className="w-full bg-emaus-lilac text-white py-6 rounded-full font-bold text-[20px] shadow-[0_20px_40px_rgba(157,123,176,0.4)] transition-all uppercase tracking-widest"
                >
                  Inscribirme al retiro
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
