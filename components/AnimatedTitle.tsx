"use client";

import { motion } from "framer-motion";

const dropVariants = {
  hidden: { opacity: 0, y: -40, rotate: -15, scale: 1.2, filter: "blur(8px)" },
  visible: (i: number) => ({ 
    opacity: 1, y: 0, rotate: 0, scale: 1, filter: "blur(0px)",
    transition: { type: "spring", bounce: 0.5, damping: 12, stiffness: 100, delay: i * 0.04 } 
  })
};

const slideUpVariants = {
  hidden: { opacity: 0, y: 50, filter: "blur(4px)" },
  visible: (i: number) => ({ 
    opacity: 1, y: 0, filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1], delay: i * 0.04 } 
  })
};

const revealVariants = {
  hidden: { opacity: 0, rotateX: -90, y: 20 },
  visible: (i: number) => ({ 
    opacity: 1, rotateX: 0, y: 0,
    transition: { duration: 0.6, type: "spring", bounce: 0.4, delay: i * 0.04 } 
  })
};

const fadeScaleVariants = {
  hidden: { opacity: 0, scale: 0.5, filter: "blur(4px)" },
  visible: (i: number) => ({ 
    opacity: 1, scale: 1, filter: "blur(0px)",
    transition: { type: "spring", bounce: 0.6, damping: 10, delay: i * 0.04 } 
  })
};

export default function AnimatedTitle({ 
  text, 
  className,
  wordStyles,
  animationType = "drop"
}: { 
  text: string; 
  className?: string;
  wordStyles?: Record<number, string>;
  animationType?: "drop" | "slideUp" | "reveal" | "fadeScale";
}) {
  const words = text.split(" ");
  
  let variants: any = dropVariants;
  if (animationType === "slideUp") variants = slideUpVariants;
  if (animationType === "reveal") variants = revealVariants;
  if (animationType === "fadeScale") variants = fadeScaleVariants;
  
  let globalIndex = 0;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={className || ""}
    >
      {words.map((word, i) => (
        <span key={i} className={`inline-block whitespace-nowrap mr-[0.3em] ${wordStyles?.[i] || ""}`}>
          {word.split("").map((char, j) => {
            const currentIndex = globalIndex++;
            return (
              <motion.span 
                key={j} 
                custom={currentIndex}
                variants={variants} 
                className={`inline-block origin-bottom ${char === '.' ? 'text-accent' : ''}`}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </motion.div>
  );
}
