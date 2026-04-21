import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Download, RefreshCw, ChevronLeft, Heart } from "lucide-react";
import { toPng } from "html-to-image";
import { letters, type Letter } from "../../data/letters";
import { Butterfly } from "../Butterfly";

interface LetterScreenProps {
  onBack: () => void;
}

export function LetterScreen({ onBack }: LetterScreenProps) {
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
    <div className="relative min-h-screen flex flex-col p-6 overflow-hidden sky-gradient">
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
        <span className="ml-2 font-serif italic text-emaus-gold-dark">Volver al inicio</span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center z-10">
        <AnimatePresence mode="wait">
          {currentLetter && (
            <motion.div
              key={currentLetter.id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.6 }}
              className="w-full max-w-md perspective-1000"
            >
              {/* THE CARD */}
              <div
                ref={cardRef}
                className="bg-white rounded-[24px] p-10 shadow-2xl border border-emaus-gold/20 relative overflow-hidden spirit-card-shadow"
              >
                {/* Decorative Quotes */}
                <div className="absolute top-5 left-8 font-serif text-[80px] text-emaus-gold opacity-20 pointer-events-none line-height-1">
                  “
                </div>
                
                <div className="mb-8 border-l-3 border-emaus-gold pl-5 min-h-[120px]">
                  <p className="font-serif text-[19px] text-emaus-text leading-relaxed italic">
                    {currentLetter.message}
                  </p>
                </div>

                <div className="bg-[#fdfaf5] p-5 rounded-xl border border-dashed border-emaus-gold">
                  <p className="text-[11px] font-sans uppercase tracking-[1px] text-emaus-gold font-bold mb-2">
                    Compromiso del día
                  </p>
                  <p className="font-sans font-medium text-[15px] text-emaus-text">
                    {currentLetter.commitment}
                  </p>
                </div>

                <div className="mt-8 flex justify-between items-center text-[10px] text-stone-400 font-serif italic">
                  <span>Emaús Mujeres</span>
                  <span className="text-emaus-gold font-bold border-l border-emaus-gold/20 pl-2">San Francisco de Asís</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full max-w-md">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={getNewLetter}
            className="flex-1 flex items-center justify-center gap-2 text-emaus-lilac font-semibold text-[13px] underline cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Recibir otra carta
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownload}
            disabled={isDownloading}
            className="flex-1 flex items-center justify-center gap-2 bg-emaus-gold text-white py-2 px-4 rounded-lg font-bold text-[12px] shadow-sm disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            {isDownloading ? "Guardando..." : "Descargar PNG"}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
