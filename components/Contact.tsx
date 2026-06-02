"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import AnimatedTitle from "./AnimatedTitle";
import { Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate submission
    setTimeout(() => {
      setStatus("success");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="px-6 relative">
      <div className="max-w-[1280px] mx-auto grid lg:grid-cols-2 gap-16 items-center">
        
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="mb-6">
            <AnimatedTitle 
              text="LET'S BUILD SOMETHING GREAT." 
              className="text-[clamp(2.25rem,4vw,4rem)] font-black tracking-tight"
              wordStyles={{ 2: "text-foreground/40" }}
              animationType="fadeScale"
            />
          </div>
          <p className="font-serif text-foreground/60 text-lg mb-8 max-w-md">
            Ready to elevate your digital presence? Get in touch with us and let's discuss your next project.
          </p>
          
          <div className="space-y-4 text-foreground/80">
            <p className="font-serif text-2xl md:text-3xl italic">hello@exaggerated.com</p>
            <p className="font-serif text-2xl md:text-3xl italic">+1 (555) 000-0000</p>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          onSubmit={handleSubmit}
          className="bg-foreground/[0.02] border-[1px] border-foreground/10 p-8 md:p-10 rounded-lg space-y-6 relative"
        >
          {status === "success" && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 z-20 bg-background/95 backdrop-blur-sm rounded-lg flex flex-col items-center justify-center text-center p-8 border border-accent/20"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4 text-accent">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
              <p className="text-foreground/60">We'll get back to you within 24 hours.</p>
            </motion.div>
          )}

          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-foreground/80 block">Name</label>
            <input
              type="text"
              id="name"
              required
              className="w-full bg-foreground/5 border border-foreground/10 rounded-md px-4 py-3 text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              placeholder="John Doe"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-foreground/80 block">Email</label>
            <input
              type="email"
              id="email"
              required
              className="w-full bg-foreground/5 border border-foreground/10 rounded-md px-4 py-3 text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              placeholder="john@example.com"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-foreground/80 block">Message</label>
            <textarea
              id="message"
              required
              rows={4}
              className="w-full bg-foreground/5 border border-foreground/10 rounded-md px-4 py-3 text-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none"
              placeholder="Tell us about your project..."
            />
          </div>
          
          <button
            type="submit"
            disabled={status === "submitting"}
            className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-accent text-white font-bold rounded-lg hover:bg-accent/90 transition-all active:translate-y-[1px] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {status === "submitting" ? "Sending..." : "Send Message"}
            <Send className="w-4 h-4" />
          </button>
        </motion.form>
        
      </div>
    </section>
  );
}
