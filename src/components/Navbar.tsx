"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const links = [
    { name: "Events", href: "/events" },
    { name: "About", href: "/about" },
    { name: "The List", href: "/contact", highlight: true },
  ];

  return (
    <nav className="sticky top-0 z-[999] bg-ink/90 backdrop-blur-md border-b-2 border-plum py-4 px-6 md:px-12 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Wordmark */}
        <Link href="/" className="group flex items-center space-x-2">
          <motion.span
            whileHover={{ scale: 1.05, rotate: -1 }}
            className="font-archivo text-2xl tracking-tighter text-flash hover:text-magenta transition-colors duration-200"
          >
            THE SESH<span className="text-magenta font-archivo font-extrabold">.</span>
          </motion.span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className="relative font-space font-medium text-sm tracking-wider uppercase"
              >
                <motion.span
                  whileHover={{ y: -1 }}
                  className={`flex items-center space-x-1 transition-colors duration-200 py-1.5 px-3 rounded ${
                    link.highlight
                      ? "bg-magenta text-ink border-2 border-ink font-semibold shadow-[3px_3px_0px_#C6FF3D] hover:bg-lime hover:shadow-[3px_3px_0px_#FF2E88]"
                      : isActive
                      ? "text-magenta font-semibold"
                      : "text-flash hover:text-cyber"
                  }`}
                >
                  {link.name === "The List" && (
                    <Sparkles className="w-3.5 h-3.5 animate-pulse text-ink" />
                  )}
                  <span>{link.name}</span>
                </motion.span>
                {isActive && !link.highlight && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-magenta"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-flash hover:text-magenta focus:outline-none p-1 border-2 border-transparent hover:border-magenta rounded transition-all duration-200"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-ink border-t border-plum"
          >
            <div className="flex flex-col space-y-4 px-6 py-6 pb-8 border-b-2 border-magenta">
              {links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-space font-medium text-lg tracking-widest uppercase"
                  >
                    <motion.div
                      whileTap={{ scale: 0.98 }}
                      className={`flex items-center justify-between p-3 rounded-lg border-2 ${
                        link.highlight
                          ? "bg-magenta text-ink border-ink font-semibold shadow-[4px_4px_0px_#C6FF3D]"
                          : isActive
                          ? "bg-plum/50 border-magenta text-magenta"
                          : "border-transparent text-flash hover:border-cyber/30 hover:text-cyber"
                      }`}
                    >
                      <span className="flex items-center space-x-2">
                        {link.name === "The List" && <Sparkles className="w-4 h-4 text-ink" />}
                        <span>{link.name}</span>
                      </span>
                      {link.name !== "The List" && (
                        <span className="font-marker text-xs text-plum font-normal lowercase select-none">
                          {isActive ? "active" : "go"}
                        </span>
                      )}
                    </motion.div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
