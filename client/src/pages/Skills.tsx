import { motion } from "framer-motion";
import { useSkills } from "@/hooks/use-portfolio";
import { SkillCard } from "@/components/SkillCard";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function Skills() {
  const { data: skills, isLoading, error } = useSkills();

  // Group skills by category if we have data
  const groupedSkills = skills?.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <div className="h-full flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 flex items-center gap-3">
          My Skills <span className="w-20 h-1 bg-primary rounded-full"></span>
        </h2>
        <p className="text-muted-foreground">
          A collection of technologies and tools I work with.
        </p>
      </motion.div>

      <div className="flex-grow overflow-y-auto pr-2 pb-4 -mr-2">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-xl w-full" />
            ))}
          </div>
        ) : error ? (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>Failed to load skills. Please try again later.</AlertDescription>
          </Alert>
        ) : (
          <div className="space-y-8">
            {groupedSkills && Object.entries(groupedSkills).map(([category, categorySkills], groupIndex) => (
              <motion.div 
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: groupIndex * 0.1 }}
              >
                <h3 className="text-lg font-bold text-primary mb-4 uppercase tracking-wider text-sm border-b border-border/50 pb-2 inline-block">
                  {category}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                  {categorySkills.map((skill, index) => (
                    <SkillCard key={skill.id} skill={skill} index={index} />
                  ))}
                </div>
              </motion.div>
            ))}
            
            {!skills?.length && (
              <div className="text-center py-20 text-muted-foreground">
                No skills found.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
