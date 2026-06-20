"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Camera, Sparkles, Plus } from "lucide-react";
import { InstagramIcon } from "@/components/SocialIcons";
import CountdownTimer from "@/components/CountdownTimer";
import MarqueeTicker from "@/components/MarqueeTicker";
import EventCard from "@/components/EventCard";
import { EVENTS } from "@/lib/events";

export default function HomePage() {
  // Get 3 upcoming events
  const upcomingEvents = EVENTS.filter((e) => !e.isPast).slice(0, 3);

  // Fade-in animation configs for sections
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.5 },
  };

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative bg-ink pt-16 pb-20 sm:pb-24 px-6 md:px-12 flex flex-col items-center overflow-hidden border-b-4 border-ink">
        {/* Background grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#2B1B3D_1px,transparent_1px),linear-gradient(to_bottom,#2B1B3D_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

        <div className="max-w-5xl w-full flex flex-col items-center text-center space-y-8 sm:space-y-10 relative z-10">
          {/* Tagline sticker */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: -3 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            className="bg-magenta text-ink border-2 border-ink rounded px-3 py-1 font-marker text-sm sm:text-base tracking-widest uppercase shadow-[3px_3px_0px_#C6FF3D]"
          >
            next drop: JULY 18
          </motion.div>

          {/* Big Archivo Black Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-archivo text-4xl sm:text-6xl md:text-8xl tracking-tight text-flash leading-none"
          >
            THE HOUSE PARTY.
            <br />
            <span className="text-magenta neon-shadow-magenta">RE-ENGINEERED.</span>
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="font-space text-base sm:text-lg md:text-xl text-flash/90 max-w-2xl leading-relaxed"
          >
            No generic playlists. No stuffy clubs. We build intimate, highly-themed nights with custom
            lighting, visual stickers, and retro flash cameras. Exclusive to the list.
          </motion.p>

          {/* Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, type: "spring" }}
            className="w-full flex justify-center py-4"
          >
            <CountdownTimer />
          </motion.div>

          {/* Primary CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center pt-2"
          >
            <Link href="/contact" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.05, rotate: -1 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-8 py-4 bg-magenta text-ink font-space font-bold tracking-wider uppercase rounded-xl border-2 border-ink shadow-[4px_4px_0px_#C6FF3D] hover:bg-lime hover:shadow-[4px_4px_0px_#FF2E88] transition-all duration-200 text-sm sm:text-base"
              >
                Get on the List
              </motion.button>
            </Link>
            <Link href="/events" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.05, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-flash text-flash font-space font-medium tracking-wider uppercase rounded-xl hover:bg-flash hover:text-ink transition-colors duration-200 text-sm sm:text-base"
              >
                Explore Drops
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. MARQUEE TICKER STRIP */}
      <MarqueeTicker bg="bg-magenta" textColor="text-ink" />

      {/* 3. UPCOMING SESH SECTION (Light Flash Background) */}
      <section className="bg-flash text-ink py-20 sm:py-24 px-6 md:px-12 border-b-4 border-ink">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Header */}
          <motion.div {...fadeInUp} className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-marker text-coral text-lg sm:text-xl tracking-wider uppercase block transform -rotate-1 origin-left">
                rsvp active
              </span>
              <h2 className="font-archivo text-3xl sm:text-5xl md:text-6xl tracking-tight text-ink uppercase leading-none">
                Upcoming Drops
              </h2>
            </div>
            <Link
              href="/events"
              className="group flex items-center space-x-1 font-space font-bold text-xs sm:text-sm tracking-widest uppercase text-ink hover:text-magenta transition-colors duration-200"
            >
              <span>View All Drops</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
            </Link>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4 }}
              >
                <EventCard event={event} />
              </motion.div>
            ))}
          </div>

          {/* Sticker note at bottom */}
          <motion.div
            {...fadeInUp}
            className="flex justify-center pt-4"
          >
            <div className="bg-ink text-flash border-2 border-ink rounded-lg p-3 px-6 transform rotate-1 font-marker text-sm tracking-wider uppercase shadow-[3px_3px_0px_#FF2E88] max-w-sm text-center">
              ⚠ spots are extremely limited. don&apos;t sleep.
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. ABOUT TEASER SECTION */}
      <section className="bg-plum py-20 sm:py-24 px-6 md:px-12 border-b-4 border-ink relative overflow-hidden">
        {/* Flash camera decorative elements */}
        <div className="absolute top-12 left-10 text-flash/10 transform -rotate-12 hidden md:block">
          <Camera className="w-24 h-24" />
        </div>
        <div className="absolute bottom-12 right-10 text-flash/10 transform rotate-12 hidden md:block">
          <Sparkles className="w-24 h-24" />
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <motion.span
            {...fadeInUp}
            className="font-marker text-cyber text-lg sm:text-xl tracking-widest uppercase block"
          >
            The Manifesto
          </motion.span>
          <motion.h2
            {...fadeInUp}
            className="font-archivo text-3xl sm:text-5xl md:text-6xl tracking-tight text-flash uppercase leading-tight"
          >
            NO MORE REPETITIVE CLUB NIGHTS.
          </motion.h2>
          <motion.p
            {...fadeInUp}
            className="font-space text-base sm:text-lg text-flash/80 leading-relaxed max-w-2xl mx-auto"
          >
            We got tired of expensive drinks, generic charts, and rooms full of people staring at their phones.
            So we started hosting themed, visual house parties with handpicked lineups, immersive stickers,
            and free flash cameras. We curate the night. You dance.
          </motion.p>
          <motion.div {...fadeInUp} className="pt-2">
            <Link href="/about">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-cyber text-ink font-space font-bold tracking-wider uppercase rounded-xl border-2 border-ink shadow-[4px_4px_0px_#FF2E88] hover:bg-flash hover:shadow-[4px_4px_0px_#C6FF3D] transition-all duration-200 text-xs sm:text-sm"
              >
                Read Our Story
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 5. INSTAGRAM GRID TEASER */}
      <section className="bg-ink py-20 sm:py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Header */}
          <motion.div {...fadeInUp} className="text-center space-y-2">
            <span className="font-marker text-magenta text-lg sm:text-xl tracking-wider uppercase block">
              @thesesh.co
            </span>
            <h2 className="font-archivo text-3xl sm:text-5xl tracking-tight text-flash uppercase">
              FOLLOW THE FEED
            </h2>
            <p className="font-space text-xs sm:text-sm text-flash/60 max-w-md mx-auto">
              Visual snippets from disposable snapshots, party ticket stamps, and late-night snapshots.
            </p>
          </motion.div>

          {/* Polaroid Feed Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {/* Tile 1 */}
            <motion.div
              whileHover={{ scale: 1.03, rotate: -2 }}
              className="bg-flash p-3 sm:p-4 rounded-xl border-2 border-ink shadow-md flex flex-col justify-between aspect-square"
            >
              <div className="w-full h-[82%] bg-ink rounded relative overflow-hidden flex items-center justify-center border border-ink">
                <Camera className="w-8 h-8 text-magenta" />
                <div className="absolute top-2 left-2 bg-magenta text-ink text-[8px] font-archivo font-bold px-1 rounded">
                  FLASH ACTIVE
                </div>
              </div>
              <span className="font-marker text-[9px] sm:text-xs text-ink/75 tracking-wider uppercase text-center mt-2 block">
                snap #084
              </span>
            </motion.div>

            {/* Tile 2 */}
            <motion.div
              whileHover={{ scale: 1.03, rotate: 3 }}
              className="bg-flash p-3 sm:p-4 rounded-xl border-2 border-ink shadow-md flex flex-col justify-between aspect-square"
            >
              <div className="w-full h-[82%] bg-lime rounded relative overflow-hidden flex items-center justify-center border border-ink">
                <span className="font-archivo text-xl sm:text-2xl text-ink tracking-tight font-extrabold uppercase text-center leading-none px-2">
                  NO
                  <br />
                  PHOTOS
                </span>
                <Plus className="absolute top-2 right-2 w-4 h-4 text-ink" />
              </div>
              <span className="font-marker text-[9px] sm:text-xs text-ink/75 tracking-wider uppercase text-center mt-2 block">
                rule #1
              </span>
            </motion.div>

            {/* Tile 3 */}
            <motion.div
              whileHover={{ scale: 1.03, rotate: -1 }}
              className="bg-flash p-3 sm:p-4 rounded-xl border-2 border-ink shadow-md flex flex-col justify-between aspect-square"
            >
              <div className="w-full h-[82%] bg-ink rounded relative overflow-hidden flex items-center justify-center border border-ink">
                <Sparkles className="w-8 h-8 text-cyber" />
                <div className="absolute bottom-2 right-2 bg-cyber text-ink text-[8px] font-space font-medium px-1 rounded uppercase">
                  99% loaded
                </div>
              </div>
              <span className="font-marker text-[9px] sm:text-xs text-ink/75 tracking-wider uppercase text-center mt-2 block">
                glow state
              </span>
            </motion.div>

            {/* Tile 4 */}
            <motion.div
              whileHover={{ scale: 1.03, rotate: 2 }}
              className="bg-flash p-3 sm:p-4 rounded-xl border-2 border-ink shadow-md flex flex-col justify-between aspect-square"
            >
              <div className="w-full h-[82%] bg-coral rounded relative overflow-hidden flex items-center justify-center border border-ink">
                <span className="font-marker text-lg sm:text-2xl text-ink tracking-tighter uppercase transform -rotate-12">
                  rsvp only
                </span>
              </div>
              <span className="font-marker text-[9px] sm:text-xs text-ink/75 tracking-wider uppercase text-center mt-2 block">
                ticket stamp
              </span>
            </motion.div>
          </div>

          {/* Social link CTA */}
          <div className="flex justify-center pt-2">
            <Link
              href="https://instagram.com/thesesh.co"
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-6 py-3 bg-ink border-2 border-flash text-flash hover:text-magenta hover:border-magenta font-space font-bold tracking-wider uppercase rounded-xl transition-colors duration-200 text-xs sm:text-sm"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Go to Instagram</span>
              </motion.button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
