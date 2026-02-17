import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { User, Code2, Briefcase, Mail, Home } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Home", icon: Home },
    { href: "/about", label: "About", icon: User },
    { href: "/skills", label: "Skills", icon: Code2 },
    { href: "/works", label: "Works", icon: Briefcase },
    { href: "/contact", label: "Contact", icon: Mail },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:sticky md:top-0 md:bottom-auto md:left-0 md:translate-x-0 md:w-20 md:h-screen md:flex md:flex-col md:justify-center md:items-center md:py-8">
      <div className="flex items-center gap-2 p-2 rounded-full bg-white/90 backdrop-blur-lg border border-border shadow-2xl shadow-black/5 md:flex-col md:gap-6 md:p-4 md:rounded-2xl">
        {links.map((link) => {
          const isActive = location === link.href;
          const Icon = link.icon;
          
          return (
            <Link key={link.href} href={link.href}>
              <div 
                className={cn(
                  "relative flex items-center justify-center w-12 h-12 rounded-full transition-all duration-300 cursor-pointer group",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
                title={link.label}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-primary/10 rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className="w-5 h-5 z-10" />
                
                {/* Tooltip for desktop */}
                <span className="absolute left-14 bg-foreground text-background text-xs px-2 py-1 rounded opacity-0 -translate-x-2 pointer-events-none transition-all group-hover:opacity-100 group-hover:translate-x-0 hidden md:block whitespace-nowrap">
                  {link.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
