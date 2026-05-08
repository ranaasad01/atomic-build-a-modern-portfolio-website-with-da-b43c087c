"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SkillBadge from "@/components/ui/SkillBadge";
import { skillCategories } from "@/lib/data";

const categoryColors: Record<string, string> = {
  Frontend: "text-blue-400",
  Backend: "text-green-400",
  "Tools & DevOps": "text-orange-400",
};

const categoryBg: Record<string, string> = {
  Frontend: "bg-blue-400/10 border-blue-400/20",
  Backend: "bg-green-400/10 border-green-400/20",
  "Tools & DevOps": "bg-orange-400/10 border-orange-400/20",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(99,102,241,0.04),transparent)]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20 mb-4">
            Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Skills &amp; <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-muted max-w-xl mx-auto">
            A curated set of tools and technologies I use to build modern, scalable applications.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {skillCategories.map((cat, catIndex) => (
            <ScrollReveal key={cat.category} delay={catIndex * 0.1}>
              <div className="p-6 rounded-2xl bg-card border border-card-border hover:border-accent/20 transition-colors h-full">
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className={"inline-block px-3 py-1 rounded-full text-xs font-semibold border " + (categoryBg[cat.category] || "bg-accent/10 border-accent/20")}
                  >
                    <span className={categoryColors[cat.category] || "text-accent"}>
                      {cat.category}
                    </span>
                  </span>
                  <span className="text-xs text-muted">{cat.skills.length} skills</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, i) => (
                    <SkillBadge
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      index={i + catIndex * 8}
                    />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Proficiency legend */}
        <ScrollReveal delay={0.3} className="mt-10 flex items-center justify-center gap-6 flex-wrap">
          <span className="text-xs text-muted">Proficiency:</span>
          {[
            { dots: 1, label: "Beginner" },
            { dots: 3, label: "Intermediate" },
            { dots: 5, label: "Expert" },
          ].map(({ dots, label }) => (
            <div key={label} className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: i < dots ? "rgb(99,102,241)" : "rgba(99,102,241,0.2)" }}
                  />
                ))}
              </div>
              <span className="text-xs text-muted">{label}</span>
            </div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
