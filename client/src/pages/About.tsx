import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto h-full flex flex-col overflow-y-auto pr-3 scrollbar-thin scrollbar-thumb-primary/40 scrollbar-track-transparent">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold font-display mb-8 flex items-center gap-3">
          About Me <span className="w-20 h-1 bg-primary rounded-full"></span>
        </h2>
        <div className="prose prose-lg text-muted-foreground mb-8">
  <p className="text-lg font-medium text-foreground mb-3">
   I am a B.Tech CSE (AI & ML) student at ANITS (Anil Neerukonda Institute of Technology & Sciences) with a strong passion for building intelligent full-stack web applications, developing Machine Learning models, and designing clean, user-focused UI/UX experiences.
  </p>

  <p>
    I enjoy developing complete products — from clean UI/UX interfaces to scalable backend systems — while integrating AI/ML models into real-world solutions.
  </p>

  <p>
   Currently, I’m focused on building ML models, improving UI/UX design, developing full stack technical skills, and creating automation workflows using tools like n8n.My goal is to become a Full Stack + AI/ML Engineer and contribute to impactful products that solve real-world problems.
  </p>
</div>


        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="border-none shadow-md bg-muted/30">
            <CardContent className="p-6">
              <h3 className="font-display text-xl font-bold mb-2 text-primary">Education</h3>
              <p className="font-semibold">B.Tech in CSE (AI & ML)</p>
              <p className="text-sm text-muted-foreground">
                ANITS – Anil Neerukonda Institute of Technology & Sciences
              </p>
              <p className="text-sm text-muted-foreground">Current Student</p>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-md bg-muted/30">
            <CardContent className="p-6">
              <h3 className="font-display text-xl font-bold mb-2 text-primary">Interests</h3>
              <p className="font-semibold">Full Stack Development</p>
              <p className="text-sm text-muted-foreground">
                AI/ML Models, UI/UX Design
              </p>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}
