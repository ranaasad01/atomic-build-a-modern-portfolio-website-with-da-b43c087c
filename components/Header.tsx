"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu } from 'lucide-react';
import ThemeToggle from "./ThemeToggle";
import MobileMenu from "./MobileMenu";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollDirection } from "@/hooks/useScrollDirection";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection();
  const { scrollDirection, scrollY } = useScrollDirection();

  const isScrolled = scrollY > 20;
  const isHidden = scrollDirection === "down" && scrollY > 100;

  const handleNavClick = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <AnimatePresence>
        <motion.header
          initial={{ y: 0 }}
          animate={{ y: isHidden ? -100 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={cn(
            "fixed top-0 left-0 right-0 z-30 transition-all duration-300",
            isScrolled
              ? "py-3 bg-background/80 backdrop-blur-xl border-b border-card-border/50 shadow-lg shadow-black/10"
              : "py-5 bg-transparent"
          )}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
            <motion.button
              onClick={() => handleNavClick("#home")}
              className="text-xl font-bold"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-gradient">AM</span>
              <span className="text-foreground/40 ml-1 text-sm font-normal hidden sm:inline">
                / dev
              </span>
            </motion.button>

            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className={cn(
                      "relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200",
                      isActive ? "text-accent" : "text-muted hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNav"
                        className="absolute inset-0 bg-accent/10 rounded-lg border border-accent/20"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <motion.button
                onClick={() => handleNavClick("#contact")}
                className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-accent hover:bg-indigo-600 text-white text-sm font-medium transition-colors duration-200"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Hire Me
              </motion.button>
              <button
                onClick={() => setMobileOpen(true)}
                className="md:hidden w-9 h-9 rounded-full flex items-center justify-center bg-card border border-card-border hover:border-accent/50 transition-colors"
                aria-label="Open menu"
              >
                <Menu size={16} />
              </button>
            </div>
          </div>
        </motion.header>
      </AnimatePresence>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
