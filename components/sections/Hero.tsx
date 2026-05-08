"use client";

import { motion } from "framer-motion";
import { ArrowDown, Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, Mail } from 'lucide-react';
import { personalInfo } from "@/lib/data";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] } },
};

const socialLinks = [
  { href: "https://github.com/alexmorgan", icon: Github, label: "GitHub" },
  { href: "https://linkedin.com/in/alexmorgan", icon: Linkedin, label: "LinkedIn" },
  { href: "https://twitter.com/alexmorgan", icon: Twitter, label: "Twitter" },
  { href: "mailto:alex@alexmorgan.dev", icon: Mail, label: "Email" },
];

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "40+", label: "Projects Built" },
  { value: "25+", label: "Happy Clients" },
];

export default function Hero() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.15),rgba(255,255,255,0))]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl animate-pulse-slow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-16 w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center"
        >
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              {personalInfo.availability}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
          >
            <span className="block text-foreground">Hi, I&apos;m</span>
            <span className="block text-gradient mt-1">{personalInfo.name}</span>
          </motion.h1>

          <motion.div variants={item} className="mb-6">
            <span className="text-xl sm:text-2xl md:text-3xl font-semibold text-muted">
              {personalInfo.title}
            </span>
          </motion.div>

          <motion.p
            variants={item}
            className="max-w-2xl text-base sm:text-lg text-muted leading-relaxed mb-10"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-wrap items-center justify-center gap-4 mb-14"
          >
            <motion.button
              onClick={() => handleScroll("projects")}
              className="px-7 py-3.5 rounded-xl bg-accent hover:bg-indigo-600 text-white font-semibold text-sm transition-all duration-200 glow-sm hover:glow"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              View My Work
            </motion.button>
            <motion.button
              onClick={() => handleScroll("contact")}
              className="px-7 py-3.5 rounded-xl border border-card-border hover:border-accent/50 bg-card/50 hover:bg-accent/5 text-foreground font-semibold text-sm transition-all duration-200"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              Contact Me
            </motion.button>
          </motion.div>

          <motion.div variants={item} className="flex items-center gap-4 mb-16">
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-card border border-card-border hover:border-accent/50 hover:bg-accent/10 text-muted hover:text-accent transition-all duration-200"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            variants={item}
            className="grid grid-cols-3 gap-8 sm:gap-16 mb-16"
          >
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-gradient mb-1">{value}</div>
                <div className="text-xs sm:text-sm text-muted">{label}</div>
              </div>
            ))}
          </motion.div>

          <motion.button
            variants={item}
            onClick={() => handleScroll("about")}
            className="flex flex-col items-center gap-2 text-muted hover:text-accent transition-colors"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
            <ArrowDown size={16} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
