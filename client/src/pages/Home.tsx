import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Download } from "lucide-react";
import { SocialLinks } from "@/components/SocialLinks";

export default function Home() {
  return (
    <div className="h-full flex flex-col justify-center gap-8 md:gap-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
          Available for hire
        </span>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight leading-[1.1] mb-6">
          I'm <span className="text-primary">Yeswanth</span>,<br />
          Full Stack Dev <span className="text-muted-foreground">&</span><br />
          AI/ML Enthusiast
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-lg leading-relaxed mb-8">
          Crafting intelligent web experiences. I bridge the gap between complex machine learning algorithms and intuitive, beautiful user interfaces.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
  <Link href="/contact">
    <Button size="lg" className="text-base h-12 px-8 rounded-full shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all">
      Contact Me <ArrowRight className="ml-2 w-4 h-4" />
    </Button>
  </Link>

  {/* Download Resume */}
  <a href="/resume.pdf" download>
    <Button variant="outline" size="lg" className="text-base h-12 px-8 rounded-full border-2 hover:bg-muted/50">
      Download CV <Download className="ml-2 w-4 h-4" />
    </Button>
  </a>

  {/* GitHub Link */}
  <a
    href="https://github.com/yaswanth02"
    target="_blank"
  >
    <Button variant="outline" size="lg" className="text-base h-12 px-8 rounded-full border-2 hover:bg-muted/50">
      GitHub
    </Button>
  </a>
</div>


        <SocialLinks />
      </motion.div>

      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -z-10 opacity-30 blur-3xl w-96 h-96 bg-primary/20 rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 -z-10 opacity-30 blur-3xl w-64 h-64 bg-blue-300/20 rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none" />
    </div>
  );
}
