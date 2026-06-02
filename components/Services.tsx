"use client";

import { motion, Variants, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { servicesData } from "@/data/services";
import AnimatedTitle from "./AnimatedTitle";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

function ServiceCard({ service }: { service: typeof servicesData[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <motion.div
      ref={ref}
      variants={itemVariants}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer bg-foreground/10 ${service.className || ""}`}
    >
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%]">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </motion.div>
      
      {/* Overlay Background */}
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/70 transition-colors duration-500 ease-out z-0" />
      
      {/* Content */}
      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end z-10">
        <div className="relative">
          <h3 className="text-2xl md:text-3xl font-bold text-white transition-transform duration-500 ease-out group-hover:-translate-y-8">
            {service.title}
          </h3>
          <p className="text-white/80 absolute top-full left-0 right-0 max-w-md opacity-0 transition-all duration-500 ease-out group-hover:-translate-y-8 group-hover:opacity-100">
            {service.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="services" className="px-6 relative">
      <div className="max-w-[1280px] mx-auto">
        <div className="mb-16 md:mb-24">
          <AnimatedTitle text="OUR EXPERTISE." animationType="slideUp" className="text-[clamp(2.25rem,4vw,4rem)] font-black tracking-tight text-foreground" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 auto-rows-[300px] lg:auto-rows-[350px]"
        >
          {servicesData.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
