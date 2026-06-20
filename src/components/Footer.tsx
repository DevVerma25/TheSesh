"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, ArrowRight } from "lucide-react";
import { InstagramIcon, TwitterXIcon } from "./SocialIcons";
import MarqueeTicker from "./MarqueeTicker";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "loading">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // Simulate signup
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1000);
  };

  return (
    <footer className="bg-plum text-flash w-full border-t-2 border-ink relative overflow-hidden">
      {/* Marquee ticker sitting at the top of the footer as a section divider */}
      <MarqueeTicker reverse={true} bg="bg-lime" textColor="text-ink" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Brand & Vibe */}
          <div className="col-span-1 md:col-span-6 flex flex-col space-y-4">
            <span className="font-archivo text-3xl sm:text-4xl tracking-tighter">
              THE SESH<span className="text-magenta font-archivo">.</span>
            </span>
            <p className="font-space text-sm sm:text-base text-flash/80 max-w-md leading-relaxed">
              Curated, themed house parties for those who want exclusive, well-produced nights
              rather than generic club rounds. No two nights alike. RSVP only.
            </p>
            {/* Social Icons */}
            <div className="flex items-center space-x-4 pt-2">
              <Link
                href="https://instagram.com/thesesh.co"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow The Sesh on Instagram"
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 bg-ink rounded-lg border-2 border-ink hover:border-magenta text-flash hover:text-magenta transition-colors duration-200"
                >
                  <InstagramIcon className="w-5 h-5" />
                </motion.div>
              </Link>
              <Link
                href="https://twitter.com/theseshco"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow The Sesh on Twitter/X"
              >
                <motion.div
                  whileHover={{ scale: 1.15, rotate: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 bg-ink rounded-lg border-2 border-ink hover:border-magenta text-flash hover:text-magenta transition-colors duration-200"
                >
                  <TwitterXIcon className="w-5 h-5" />
                </motion.div>
              </Link>
              <Link href="mailto:party@thesesh.co" aria-label="Email The Sesh">
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2.5 bg-ink rounded-lg border-2 border-ink hover:border-magenta text-flash hover:text-magenta transition-colors duration-200"
                >
                  <Mail className="w-5 h-5" />
                </motion.div>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 md:col-span-2 flex flex-col space-y-3">
            <span className="font-archivo text-xs tracking-widest text-cyber uppercase">
              Navigation
            </span>
            <Link
              href="/events"
              className="font-space text-sm sm:text-base hover:text-magenta transition-colors duration-200"
            >
              The Drops
            </Link>
            <Link
              href="/about"
              className="font-space text-sm sm:text-base hover:text-magenta transition-colors duration-200"
            >
              Our Vibe
            </Link>
            <Link
              href="/contact"
              className="font-space text-sm sm:text-base hover:text-magenta transition-colors duration-200"
            >
              Get on List
            </Link>
          </div>

          {/* Signup form */}
          <div className="col-span-1 md:col-span-4 flex flex-col space-y-4">
            <span className="font-archivo text-xs tracking-widest text-cyber uppercase">
              Get on the list
            </span>
            <p className="font-space text-xs sm:text-sm text-flash/80">
              Receive secret drop coordinates & RSVP links before they hit Instagram.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="enter your email..."
                  required
                  disabled={status === "success" || status === "loading"}
                  className="w-full px-4 py-3 bg-ink border-2 border-ink text-flash placeholder:text-flash/40 rounded-xl font-space text-sm focus:border-magenta focus:ring-1 focus:ring-magenta outline-none transition-colors duration-200 pr-12"
                />
                <button
                  type="submit"
                  disabled={status === "success" || status === "loading"}
                  className="absolute right-2 p-2 bg-magenta text-ink hover:bg-lime rounded-lg transition-colors duration-200 flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {status === "success" && (
                <span className="font-marker text-xs text-lime tracking-wide mt-1.5 block">
                  ✓ you&apos;re locked in. stay tuned!
                </span>
              )}
            </form>
          </div>
        </div>

        {/* Bottom divider and copyright */}
        <div className="mt-12 pt-8 border-t border-ink/40 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-space text-xs text-flash/60">
            &copy; {new Date().getFullYear()} THE SESH. ALL RIGHTS RESERVED.
          </span>
          <span className="font-marker text-xs text-coral tracking-widest lowercase select-none">
            designed for late nights only.
          </span>
        </div>
      </div>
    </footer>
  );
}
