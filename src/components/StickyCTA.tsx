"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function StickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 400px (past the hero)
      if (window.scrollY > 400) {
        setShow(true);
      } else {
        setShow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-6 right-6 z-[10001]"
        >
          <Link href="/contact" passHref>
            <motion.button
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-magenta text-ink font-space font-medium text-sm tracking-wider uppercase rounded-full shadow-[0_4px_20px_rgba(255,46,136,0.4)] border-2 border-ink hover:bg-flash hover:text-magenta hover:border-magenta transition-colors duration-200"
            >
              Join the List
            </motion.button>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
