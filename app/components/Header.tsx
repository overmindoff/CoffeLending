"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();

  // Show background only after scrolling past the hero
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 1]);

  useEffect(() => { setMounted(true); }, []);
  if (!mounted) return null;

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-12 lg:px-24 py-3"
    >
      {/* Backdrop that fades in on scroll */}
      <motion.div
        className="absolute inset-0 bg-coffee-dark/90 backdrop-blur-md border-b border-white/5"
        style={{ opacity: bgOpacity }}
      />

      {/* Logo */}
      <a href="#" className="relative z-10 flex items-center gap-3 group">
        <div className="w-32 h-32 rounded-full overflow-hidden ring-2 ring-coffee-brown/30 group-hover:ring-coffee-brown/60 transition-all duration-300 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.png"
            alt="Black Bean Roastery"
            className="w-full h-full object-cover"
          />
        </div>
        <span className="font-display text-coffee-cream font-semibold text-lg tracking-wide hidden sm:block">
          Black Bean Roastery
        </span>
      </a>

      {/* Nav links */}
      <nav className="relative z-10 flex items-center gap-6 sm:gap-8">
        {[
          { label: "Процесс", href: "#story" },
          { label: "Меню", href: "#menu" },
          { label: "Контакты", href: "#contact" },
        ].map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-coffee-cream-muted hover:text-coffee-cream text-sm tracking-wide transition-colors duration-200"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </motion.header>
  );
}
