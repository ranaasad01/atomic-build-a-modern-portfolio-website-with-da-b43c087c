"use client";

import { motion } from "framer-motion";
import { Code2 as Github, Briefcase as Linkedin, MessageCircle as Twitter, Mail, ArrowUp, Heart } from 'lucide-react';
import { personalInfo } from "@/lib/data";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-card-border py-12">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="text-xl font-bold text-gradient">AM</span>
            <span className="text-xs text-muted">Full-Stack Developer</span>
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { href: personalInfo.github, icon: Github, label: "GitHub" },
              { href: personalInfo.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: personalInfo.twitter, icon: Twitter, label: "Twitter" },
              { href: "mailto:" + personalInfo.email, icon: Mail, label: "Email" },
            ].map(({ href, icon: Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full flex items-center justify-center bg-card border border-card-border hover:border-accent/50 hover:bg-accent/10 text-muted hover:text-accent transition-all"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={15} />
              </motion.a>
            ))}
          </div>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-muted hover:text-accent transition-colors"
            whileHover={{ y: -2 }}
          >
            <span>Back to top</span>
            <div className="w-7 h-7 rounded-full flex items-center justify-center border border-card-border hover:border-accent/50 transition-colors">
              <ArrowUp size={12} />
            </div>
          </motion.button>
        </div>

        <div className="mt-8 pt-6 border-t border-card-border/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
          <span>
            &copy; {year} {personalInfo.name}. All rights reserved.
          </span>
          <span className="flex items-center gap-1.5">
            Built with <Heart size={11} className="text-red-400 fill-red-400" /> using Next.js &amp; Tailwind CSS
          </span>
        </div>
      </div>
    </footer>
  );
}
