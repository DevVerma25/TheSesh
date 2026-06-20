"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { Zap } from "lucide-react";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const shouldReduceMotion = useReducedMotion();

  // Spring settings for smooth cursor tracking lag
  const springConfig = { damping: 30, stiffness: 300, mass: 0.4 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Detect touch capability or coarse input devices
    const checkTouch = () => {
      const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
      const isTouch = coarsePointer || "ontouchstart" in window || navigator.maxTouchPoints > 0;
      setIsTouchDevice(isTouch);
      return isTouch;
    };

    const isTouch = checkTouch();
    if (isTouch) return;

    // Enable custom cursor class on body to hide native cursor
    document.body.classList.add("custom-cursor-active");
    setIsVisible(true);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 10); // Center the 20px cursor box
      cursorY.set(e.clientY - 10);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.closest("a") !== null ||
        target.closest("button") !== null ||
        target.closest(".clickable") !== null ||
        target.getAttribute("role") === "button";

      setIsHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  if (isTouchDevice || !isVisible) {
    return null;
  }

  // Bypass elastic spring lag if prefers-reduced-motion is true
  const x = shouldReduceMotion ? cursorX : cursorXSpring;
  const y = shouldReduceMotion ? cursorY : cursorYSpring;

  return (
    <motion.div
      className="fixed top-0 left-0 w-6 h-6 z-[10000] pointer-events-none"
      style={{ x, y }}
    >
      <motion.div
        animate={{
          scale: isHovered ? 1.5 : 1,
          rotate: isHovered ? 20 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 18,
        }}
        className="w-full h-full flex items-center justify-center"
      >
        <Zap
          className={`w-5 h-5 fill-current transition-colors duration-200 ${
            isHovered
              ? "text-lime drop-shadow-[0_0_8px_#C6FF3D]"
              : "text-magenta drop-shadow-[0_0_6px_#FF2E88]"
          }`}
        />
      </motion.div>
    </motion.div>
  );
}
