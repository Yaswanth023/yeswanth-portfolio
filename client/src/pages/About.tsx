import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto h-full flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold font-display mb-8 flex items-center gap-3">
          About Me <span className="w-20 h-1 bg-primary rounded-full"></span>
        </h2>
        
        <div className="prose prose-lg text-muted-foreground prose-p:leading-loose mb-10">
          <p className="text-xl font-medium text-foreground mb-4">
            I am a B.Tech CSE (AI & ML) student passionate about building full-stack web applications and AI-powered systems.
          </p>
          <p>
            My journey started with a curiosity for how machines learn, which quickly evolved into a love for building complete products. I enjoy combining Machine Learning models with clean, accessible UI/UX design to solve real-world problems.
          </p>
          <p>
            Currently, I'm focused on mastering the intersection of modern web frameworks and AI integration. My goal is to become a Full Stack + AI Engineer and work on impactful products that make a difference.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="border-none shadow-md bg-muted/30">
            <CardContent className="p-6">
              <h3 className="font-display text-xl font-bold mb-2 text-primary">Education</h3>
              <p className="font-semibold">B.Tech in CSE (AI & ML)</p>
              <p className="text-sm text-muted-foreground">Current Student</p>
            </CardContent>
          </Card>
          
          <Card className="border-none shadow-md bg-muted/30">
            <CardContent className="p-6">
              <h3 className="font-display text-xl font-bold mb-2 text-primary">Interests</h3>
              <p className="font-semibold">Full Stack Development</p>
              <p className="text-sm text-muted-foreground">Machine Learning, UI/UX Design</p>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}
