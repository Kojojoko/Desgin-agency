import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import BackgroundEffects from "@/components/BackgroundEffects";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <BackgroundEffects />
      
      {/* Transparent Hero */}
      <div className="relative z-10">
        <Hero />
      </div>
      
      {/* Global Glassmorphism Container for the rest */}
      <div className="relative z-10 flex flex-col gap-y-[clamp(4rem,8vw,8rem)] pt-[clamp(4rem,8vw,8rem)] pb-[clamp(4rem,8vw,8rem)] bg-background/50 backdrop-blur-2xl border-t border-foreground/5 shadow-[0_-20px_50px_rgba(0,0,0,0.05)] rounded-t-[3rem]">
        <Services />
        <Portfolio />
        <Contact />
      </div>
    </div>
  );
}
