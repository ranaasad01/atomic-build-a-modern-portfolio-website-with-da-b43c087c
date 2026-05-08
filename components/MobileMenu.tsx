"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from 'lucide-react';

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

export default function MobileMenu({ isOpen, onClose, activeSection }: MobileMenuProps) {
  const handleClick = (href: string) => {
    onClose();
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-72 bg-[#0f0f0f] border-l border-card-border flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-card-border">
              <span className="text-lg font-semibold text-gradient">Menu</span>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center bg-card border border-card-border hover:border-accent/50 transition-colors"
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center px-6 gap-2">
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    onClick={() => handleClick(link.href)}
                    className={
                      isActive
                        ? "text-left px-4 py-3 rounded-xl text-lg font-medium transition-all duration-200 text-accent bg-accent/10 border border-accent/20"
                        : "text-left px-4 py-3 rounded-xl text-lg font-medium transition-all duration-200 text-muted hover:text-foreground hover:bg-card"
                    }
                  >
                    {link.label}
                  </motion.button>
                );
              })}
            </nav>

            <div className="p-6 border-t border-card-border">
              <motion.button
                onClick={() => handleClick("#contact")}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="w-full text-center py-3 rounded-xl bg-accent hover:bg-indigo-600 text-white font-medium transition-colors"
              >
                Hire Me
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
