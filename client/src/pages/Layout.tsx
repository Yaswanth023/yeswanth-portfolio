import { ReactNode } from "react";
import { Navigation } from "@/components/Navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen w-full bg-background flex flex-col md:flex-row overflow-hidden relative">
      <Navigation />
      
      <main className="flex-1 p-4 pb-24 md:p-8 md:h-screen overflow-hidden flex items-center justify-center">
        <div className="w-full max-w-7xl h-full grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          
          {/* Profile Section - Always visible on large screens */}
          <div className="hidden md:flex md:col-span-4 lg:col-span-4 flex-col justify-center items-center h-full relative z-10">
             <div className="bg-white p-2 rounded-full shadow-2xl shadow-primary/20 mb-6 relative">
                {/* Unsplash portrait photo - professional looking */}
                <div className="w-48 h-48 lg:w-64 lg:h-64 rounded-full overflow-hidden border-4 border-white relative z-10">
                   {/* Replace with actual user photo if provided later. Using a professional avatar for now */}
                   <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80" 
                      alt="Yeswanth Sivarathri" 
                      className="w-full h-full object-cover"
                   />
                </div>
                
                {/* Animated rings */}
                <div className="absolute inset-0 border-2 border-primary/10 rounded-full animate-ping [animation-duration:3s]" />
                <div className="absolute -inset-4 border border-primary/5 rounded-full animate-ping [animation-duration:5s]" />
             </div>
             
             <div className="text-center">
               <h3 className="font-display text-2xl font-bold mb-1">Yeswanth Sivarathri</h3>
               <p className="text-primary font-medium">Full Stack Developer</p>
             </div>
          </div>

          {/* Main Content Area */}
          <div className="col-span-1 md:col-span-8 lg:col-span-8 h-full">
            <div className="bg-white rounded-[2.5rem] shadow-xl shadow-black/5 border border-white/50 h-full overflow-hidden relative">
              
              {/* Mobile Profile Header */}
              <div className="md:hidden flex items-center p-6 pb-2 border-b border-border/40 bg-white/50 backdrop-blur-sm sticky top-0 z-20">
                 <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md mr-4">
                   <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80" 
                      alt="Yeswanth Sivarathri" 
                      className="w-full h-full object-cover"
                   />
                 </div>
                 <div>
                   <h3 className="font-display font-bold text-lg leading-tight">Yeswanth</h3>
                   <p className="text-xs text-primary font-medium">Full Stack Dev</p>
                 </div>
              </div>

              {/* Page Content with Transitions */}
              <div className="h-full overflow-y-auto p-6 md:p-10 lg:p-12 scroll-smooth">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={location}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  >
                    {children}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
