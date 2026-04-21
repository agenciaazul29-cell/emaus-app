import { motion } from "motion/react";

interface ButterflyProps {
  color: "lila" | "gold";
  size?: number;
  initialX: number;
  initialY: number;
}

export function Butterfly({ color, size = 20, initialX, initialY }: ButterflyProps) {
  const colorClass = color === "lila" ? "fill-emaus-lilac" : "fill-emaus-gold";
  
  return (
    <motion.div
      className="absolute pointer-events-none z-0"
      initial={{ x: initialX, y: initialY, opacity: 0, scale: 0.5, rotate: 0 }}
      animate={{
        x: [initialX, initialX + 50, initialX - 20, initialX + 30],
        y: [initialY, initialY - 100, initialY - 200, initialY - 300],
        opacity: [0, 0.8, 0.8, 0],
        scale: [0.5, 1, 0.8, 0.5],
        rotate: [0, 45, -45, 10],
      }}
      transition={{
        duration: 10 + Math.random() * 10,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        className={colorClass}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12 10c-.5-1.5-2.5-3.5-4.5-3.5S3.5 8.5 3.5 10c0 3 4.5 9 8.5 10 4-1 8.5-7 8.5-10 0-1.5-1.5-3.5-3.5-3.5S12.5 8.5 12 10z" />
        <path d="M12 10c.5-1.5 2.5-3.5 4.5-3.5s4.5 2 4.5 3.5c0 3-4.5 9-8.5 10-4-1-8.5-7-8.5-10 0-1.5 1.5-3.5 3.5-3.5s4.5 2 4.5 3.5z" />
      </svg>
    </motion.div>
  );
}
