"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const letterVariants: any = {
  hidden: { opacity: 0, y: -40, rotate: -15, scale: 1.2, filter: "blur(8px)" },
  visible: (i: number) => ({ 
    opacity: 1, 
    y: 0, 
    rotate: 0, 
    scale: 1,
    filter: "blur(0px)",
    transition: { 
      type: "spring", 
      bounce: 0.5,
      damping: 12,
      stiffness: 100,
      delay: i * 0.04
    } 
  })
};

const text1 = "DESIGN".split("");
const text2 = "THAT".split("");
const text3 = "MATTERS.".split("");
const paragraphWords = "Crafting Digital Experiences That Inspire. We build bold, minimal, and highly effective interfaces for modern brands.".split(" ");

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-24">
      <div className="max-w-[1280px] w-full mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center relative z-10 pointer-events-none">
        
        <div className="lg:col-span-8 pointer-events-auto">
          <motion.h1
            initial="hidden"
            animate="visible"
            className="text-[clamp(3.5rem,8vw,8rem)] font-black leading-[0.9] tracking-tighter mb-8"
          >
            <div className="inline-block">
              {text1.map((char, i) => (
                <motion.span key={i} custom={i} variants={letterVariants} className="inline-block origin-top">{char}</motion.span>
              ))}
            </div>
            <br />
            <div className="inline-block text-foreground/40 mr-[3vw] md:mr-[1.5vw] font-serif italic font-medium">
              {text2.map((char, i) => (
                <motion.span key={i} custom={i + text1.length} variants={letterVariants} className="inline-block origin-top">{char}</motion.span>
              ))}
            </div>
            <div className="inline-block">
              {text3.map((char, i) => (
                <motion.span key={i} custom={i + text1.length + text2.length} variants={letterVariants} className={`inline-block origin-top ${char === '.' ? 'text-accent' : ''}`}>
                  {char}
                </motion.span>
              ))}
            </div>
          </motion.h1>

          <motion.div
            initial="hidden"
            animate="visible"
            className="font-serif text-xl md:text-2xl text-foreground/60 font-normal max-w-2xl mb-12 flex flex-wrap gap-x-[0.3em] gap-y-2"
          >
            {paragraphWords.map((word, i) => (
              <motion.span
                key={i}
                custom={i + 20} // Offset delay so it drops after the title
                variants={letterVariants}
                className="inline-block origin-top"
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: "easeOut", delay: 1.2 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="#portfolio"
              className="group flex items-center gap-2 px-8 py-4 bg-accent text-white font-bold rounded-lg hover:bg-accent/90 transition-all active:translate-y-[1px]"
            >
              View Work
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#contact"
              className="px-8 py-4 bg-background/50 backdrop-blur-md text-foreground font-bold rounded-lg border-[1.5px] border-foreground/20 hover:bg-foreground/5 transition-all"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
        
      </div>
    </section>
  );
}
