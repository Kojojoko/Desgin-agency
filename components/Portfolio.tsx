"use client";

import { motion, Variants, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { projectsData } from "@/data/projects";
import AnimatedTitle from "./AnimatedTitle";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: "easeOut" } },
};

function PortfolioCard({ project }: { project: typeof projectsData[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <motion.div
      ref={ref}
      variants={itemVariants}
      className="group relative rounded-lg overflow-hidden bg-foreground/5 aspect-[4/3] cursor-pointer"
    >
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </motion.div>
      
      <div className="absolute inset-0 bg-background/20 group-hover:bg-background/60 transition-colors duration-300 z-0" />
      
      <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 z-10">
        <span className="text-accent font-medium text-sm mb-2 uppercase tracking-wider">{project.category}</span>
        <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="px-6 relative">
      <div className="max-w-[1280px] mx-auto">
        <div className="mb-16 md:mb-24 flex items-end justify-between">
          <AnimatedTitle text="SELECTED WORKS." animationType="reveal" className="text-[clamp(2.25rem,4vw,4rem)] font-black tracking-tight" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {projectsData.map((project) => (
            <PortfolioCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
