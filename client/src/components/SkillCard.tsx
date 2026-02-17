import { motion } from "framer-motion";
import { type Skill } from "@shared/schema";

interface SkillCardProps {
  skill: Skill;
  index: number;
}

export function SkillCard({ skill, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-white border border-border/50 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
    >
      <div className="flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
        <span className="font-medium text-foreground">{skill.name}</span>
      </div>
      <div className="mt-2 text-xs text-muted-foreground uppercase tracking-wider font-semibold">
        {skill.category}
      </div>
    </motion.div>
  );
}
