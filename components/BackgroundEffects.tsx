"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function BackgroundEffects() {
  const { scrollYProgress } = useScroll(); // Tracks the entire page scroll

  // Images will float upwards substantially as you scroll down the page
  const y1 = useTransform(scrollYProgress, [0, 1], ["0vh", "-150vh"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["20vh", "-100vh"]);
  const y3 = useTransform(scrollYProgress, [0, 1], ["50vh", "-200vh"]);
  
  const rotate1 = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const rotate2 = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const rotate3 = useTransform(scrollYProgress, [0, 1], [15, -30]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-background">
      {/* Abstract Background Glows */}
      <div className="absolute top-[20%] left-[30%] -translate-x-1/2 w-[800px] h-[800px] bg-accent/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-foreground/5 rounded-full blur-[120px]" />

      {/* Floating Parallax Images */}
      <motion.div 
        style={{ y: y1, rotate: rotate1 }} 
        className="absolute top-[10%] right-[10%] w-[35vw] md:w-[20vw] max-w-[280px] aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl opacity-80"
      >
        <Image src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" alt="Abstract Art 1" fill className="object-cover" sizes="(max-width: 768px) 35vw, 20vw" />
      </motion.div>
      
      <motion.div 
        style={{ y: y2, rotate: rotate2 }} 
        className="absolute top-[40%] right-[70%] w-[25vw] md:w-[15vw] max-w-[220px] aspect-square rounded-full overflow-hidden hidden md:block shadow-xl opacity-90"
      >
        <Image src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop" alt="Abstract Art 2" fill className="object-cover" sizes="15vw" />
      </motion.div>
      
      <motion.div 
        style={{ y: y3, rotate: rotate3 }} 
        className="absolute top-[80%] left-[80%] w-[20vw] md:w-[12vw] max-w-[160px] aspect-[3/4] rounded-2xl overflow-hidden hidden md:block shadow-lg opacity-70"
      >
        <Image src="https://images.unsplash.com/photo-1605106702734-205df224ecce?q=80&w=800&auto=format&fit=crop" alt="Abstract Art 3" fill className="object-cover" sizes="12vw" />
      </motion.div>
    </div>
  );
}
