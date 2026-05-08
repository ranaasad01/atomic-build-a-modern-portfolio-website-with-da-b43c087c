"use client";

import { motion } from "framer-motion";

interface SkillBadgeProps {
  name: string;
  level: number;
  index: number;
}

export default function SkillBadge({ name, level, index }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-card border border-card-border hover:border-accent/40 hover:bg-accent/5 transition-all duration-200 cursor-default"
    >
      <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="w-1 h-1 rounded-full transition-colors duration-200"
            style={{ backgroundColor: i < level ? "rgb(99,102,241)" : "rgba(99,102,241,0.2)" }}
          />
        ))}
      </div>
      <span className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
        {name}
      </span>
    </motion.div>
  );
}
