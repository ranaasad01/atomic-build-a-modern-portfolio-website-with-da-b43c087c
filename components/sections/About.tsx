"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, Briefcase, Download } from 'lucide-react';
import ScrollReveal from "@/components/ui/ScrollReveal";
import { personalInfo } from "@/lib/data";
import Image from "next/image";

const highlights = [
  { icon: Calendar, label: "Experience", value: "5+ Years" },
  { icon: MapPin, label: "Location", value: "San Francisco, CA" },
  { icon: Briefcase, label: "Status", value: "Open to opportunities" },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20 mb-4">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Crafting digital{" "}
            <span className="text-gradient">experiences</span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollReveal direction="left">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="relative rounded-2xl overflow-hidden aspect-square">
                <Image
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Alex_Morgan_May19.jpg/960px-Alex_Morgan_May19.jpg"
                  alt="Alex Morgan"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 320px, 480px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              <motion.div
                className="absolute -bottom-4 -right-4 glass rounded-2xl px-5 py-4 border border-card-border"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-2xl font-bold text-gradient">40+</div>
                <div className="text-xs text-muted mt-0.5">Projects Shipped</div>
              </motion.div>

              <motion.div
                className="absolute -top-4 -left-4 glass rounded-2xl px-5 py-4 border border-card-border"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="text-2xl font-bold text-gradient">5+</div>
                <div className="text-xs text-muted mt-0.5">Years Coding</div>
              </motion.div>

              <div className="absolute -inset-4 rounded-3xl border border-accent/10 -z-10" />
              <div className="absolute -inset-8 rounded-3xl border border-accent/5 -z-10" />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={0.1}>
            <div className="space-y-6">
              <p className="text-muted text-base sm:text-lg leading-relaxed">
                {personalInfo.bio}
              </p>

              <p className="text-muted text-base leading-relaxed">
                I believe great software is built at the intersection of clean code and thoughtful
                design. Every project I take on is an opportunity to push the boundaries of what is
                possible on the web.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {highlights.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 p-4 rounded-xl bg-card border border-card-border hover:border-accent/30 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-accent" />
                    </div>
                    <div>
                      <div className="text-xs text-muted">{label}</div>
                      <div className="text-sm font-semibold text-foreground">{value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <motion.a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-indigo-600 text-white font-semibold text-sm transition-all duration-200 glow-sm"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download size={15} />
                  Download Resume
                </motion.a>
                <motion.a
                  href={"mailto:" + personalInfo.email}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-card-border hover:border-accent/50 bg-card/50 hover:bg-accent/5 text-foreground font-semibold text-sm transition-all duration-200"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get In Touch
                </motion.a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
