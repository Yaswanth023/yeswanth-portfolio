import { motion } from "framer-motion";
import { useProjects } from "@/hooks/use-portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Works() {
  const { data: projects, isLoading, error } = useProjects();

  return (
    <div className="h-full flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 flex items-center gap-3">
          My Works <span className="w-20 h-1 bg-primary rounded-full"></span>
        </h2>
        <p className="text-muted-foreground">
          Recent projects showcasing my journey in Full Stack and AI.
        </p>
      </motion.div>

      <div className="flex-grow overflow-y-auto pr-2 pb-4 -mr-2">
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-2xl w-full" />
            ))}
          </div>
        ) : error ? (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>Failed to load projects. Please try again later.</AlertDescription>
          </Alert>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-6">
            {projects?.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
            
            {!projects?.length && (
              <div className="col-span-full text-center py-20 text-muted-foreground">
                No projects found.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
