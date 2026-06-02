import Link from "next/link";
import { Globe, Mail, MessageSquare, Share2 } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-background/50 backdrop-blur-2xl py-12 px-6 relative z-10">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        
        <div className="md:col-span-2">
          <Link href="/" className="text-2xl font-black tracking-tighter block mb-4">
            EXG<span className="text-accent">.</span>
          </Link>
          <p className="font-serif text-foreground/60 max-w-sm mb-6">
            A premium design agency specializing in exaggerated minimalism, crafting bold digital experiences for modern brands.
          </p>
          <div className="flex space-x-4">
            <SocialLink href="#" icon={<Globe size={20} />} />
            <SocialLink href="#" icon={<Mail size={20} />} />
            <SocialLink href="#" icon={<MessageSquare size={20} />} />
            <SocialLink href="#" icon={<Share2 size={20} />} />
          </div>
        </div>
        
        <div>
          <h4 className="font-serif-bold mb-4 text-foreground">Quick Links</h4>
          <ul className="space-y-2">
            <li><FooterLink href="#services">Services</FooterLink></li>
            <li><FooterLink href="#portfolio">Portfolio</FooterLink></li>
            <li><FooterLink href="#contact">Contact</FooterLink></li>
            <li><FooterLink href="#">Careers</FooterLink></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-serif-bold mb-4 text-foreground">Legal</h4>
          <ul className="space-y-2">
            <li><FooterLink href="#">Privacy Policy</FooterLink></li>
            <li><FooterLink href="#">Terms of Service</FooterLink></li>
            <li><FooterLink href="#">Cookie Policy</FooterLink></li>
          </ul>
        </div>
        
      </div>
      
      <div className="max-w-[1280px] mx-auto mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-foreground/40">
        <p>&copy; {currentYear} Exaggerated Minimalism. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Designed with passion.</p>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a 
      href={href} 
      className="w-10 h-10 rounded-full bg-foreground/5 flex items-center justify-center text-foreground/70 hover:bg-accent hover:text-white transition-colors"
      target="_blank"
      rel="noopener noreferrer"
    >
      {icon}
    </a>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-foreground/60 hover:text-foreground transition-colors text-sm">
      {children}
    </Link>
  );
}
