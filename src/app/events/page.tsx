"use client";

import React from "react";
import { motion } from "framer-motion";
import { EVENTS } from "@/lib/events";
import EventCard from "@/components/EventCard";
import { Sparkles, Calendar } from "lucide-react";

export default function EventsPage() {
  // Filter events into upcoming and past
  const upcomingEvents = EVENTS.filter((e) => !e.isPast);
  const archivedEvents = EVENTS.filter((e) => e.isPast);

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  return (
    <div className="w-full bg-ink min-h-screen pb-24 px-6 md:px-12 pt-12 sm:pt-20">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Page title header */}
        <div className="text-center space-y-3">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-marker text-magenta text-lg sm:text-xl tracking-widest uppercase block transform -rotate-1"
          >
            coordinates released
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-archivo text-4xl sm:text-6xl md:text-7xl tracking-tight text-flash uppercase"
          >
            THE DROPS
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-space text-sm sm:text-base text-flash/60 max-w-lg mx-auto leading-relaxed"
          >
            All drops require approved RSVP access. Tap your desired drop, complete the coordinate signup,
            and wait for the flash text.
          </motion.p>
        </div>

        {/* Section 1: Upcoming drops */}
        <section className="space-y-8">
          <motion.div
            {...fadeInUp}
            className="flex items-center space-x-3 border-b-2 border-plum pb-4"
          >
            <Sparkles className="w-6 h-6 text-magenta" />
            <h2 className="font-archivo text-2xl sm:text-4xl tracking-tight text-flash uppercase">
              Upcoming Drops
            </h2>
            <span className="font-marker text-xs text-lime bg-ink border border-lime rounded px-2.5 py-0.5 ml-2 transform rotate-2">
              rsvp active
            </span>
          </motion.div>

          {upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4 }}
                >
                  <EventCard event={event} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center bg-plum/10 rounded-xl border border-plum/30">
              <span className="font-marker text-flash/60 text-lg uppercase">
                All drops fully booked. Next coordinates compiling...
              </span>
            </div>
          )}
        </section>

        {/* Section 2: Archived past drops */}
        <section className="space-y-8">
          <motion.div
            {...fadeInUp}
            className="flex items-center space-x-3 border-b-2 border-plum pb-4"
          >
            <Calendar className="w-6 h-6 text-flash/40" />
            <h2 className="font-archivo text-2xl sm:text-4xl tracking-tight text-flash/60 uppercase">
              The Archive
            </h2>
            <span className="font-marker text-xs text-flash/40 bg-ink border border-flash/20 rounded px-2.5 py-0.5 ml-2">
              past seshes
            </span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {archivedEvents.map((event) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <EventCard event={event} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
