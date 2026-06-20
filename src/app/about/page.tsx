"use client";

import React from "react";
import { motion } from "framer-motion";
import { Smile, Sparkles, Heart } from "lucide-react";

export default function AboutPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 },
  };

  const rules = [
    { title: "ACT RESPECTFUL", desc: "No creepy behavior. We protect our community and dancefloor fiercely." },
    { title: "NO PHONE STAIRCASE", desc: "Keep the phones pocketed on the floor. Live in the flash snapshot, not the feed." },
    { title: "DANCE FIRST", desc: "If you're not standing and moving, you're in the wrong coordinate room." },
    { title: "SWEAT & GLITTER", desc: "Dress code is unapologetic. Express yourself, act ironic, wear color." },
  ];

  return (
    <div className="w-full bg-ink text-flash pb-24 px-6 md:px-12 pt-12 sm:pt-20">
      <div className="max-w-4xl mx-auto space-y-20">
        
        {/* Header Title */}
        <div className="text-center space-y-3">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="font-marker text-lime text-lg sm:text-xl tracking-widest uppercase block transform rotate-1"
          >
            our manifesto
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-archivo text-4xl sm:text-6xl md:text-7xl tracking-tight text-flash uppercase"
          >
            OUR VIBE
          </motion.h1>
        </div>

        {/* Section 1: The Long Story */}
        <motion.section {...fadeInUp} className="space-y-6 font-space text-base sm:text-lg text-flash/90 leading-relaxed">
          <h2 className="font-archivo text-2xl sm:text-3xl text-magenta uppercase">
            HOW WE GOT STARTED
          </h2>
          <p>
            It started in a drafty Bushwick loft in the winter of &apos;24. We wanted a house party that felt like the legendary underground events of the late 90s — raw energy, disposable-camera snap flashes, customized stamps, and a crowd that actually came to dance.
          </p>
          <p>
            We bought three analog strobe rigs, four cases of cardboard disposable cameras, and printed 100 neon pink stickers that said <span className="font-marker text-magenta text-sm uppercase">&quot;rsvp required&quot;</span>. We taped them to basement stairs and streetlights. That first night, 150 people packed the loft, sweat dripping from the pipes, dancing to 135 BPM garage set until sunrise.
          </p>
          <p>
            We realized people didn&apos;t want fancy club bottle service. They wanted to feel part of a community. They wanted themed, well-produced spaces where they could escape the corporate grind and lose themselves.
          </p>
        </motion.section>

        {/* Zine Pull Quote: Neon Contrast Box */}
        <motion.div
          initial={{ opacity: 0, rotate: -1.5, scale: 0.98 }}
          whileInView={{ opacity: 1, rotate: -0.5, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100 }}
          className="bg-magenta text-ink p-8 sm:p-12 rounded-2xl border-4 border-ink shadow-[8px_8px_0px_#0E0B12] text-center space-y-4"
        >
          <Smile className="w-8 h-8 text-ink mx-auto animate-bounce" />
          <blockquote className="font-marker text-2xl sm:text-4xl leading-tight uppercase">
            &quot;WE DON&apos;T DO BACKGROUND MUSIC. WE DON&apos;T DO GENERIC NIGHTS. WE DO SESHES THAT LIVE IN THE SNAPSHOTS.&quot;
          </blockquote>
          <cite className="font-space font-bold text-xs sm:text-sm tracking-widest uppercase block pt-2 text-ink/70">
            — THE SESH COLLECTIVE
          </cite>
        </motion.div>

        {/* Section 3: The Rules / Code (Interactive Scrapbook style) */}
        <motion.section {...fadeInUp} className="space-y-8">
          <div className="flex items-center space-x-3">
            <Sparkles className="w-6 h-6 text-lime" />
            <h2 className="font-archivo text-2xl sm:text-3xl text-flash uppercase">
              THE HOUSE CODE
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rules.map((rule, idx) => (
              <div
                key={rule.title}
                className="bg-plum p-6 rounded-xl border-2 border-ink shadow-[4px_4px_0px_#FF2E88] flex flex-col space-y-2 relative overflow-hidden"
              >
                {/* Accent label number */}
                <span className="absolute top-4 right-4 font-marker text-cyber text-2xl opacity-40 select-none">
                  0{idx + 1}
                </span>
                <span className="font-archivo text-base sm:text-lg text-lime uppercase tracking-wider">
                  {rule.title}
                </span>
                <p className="font-space text-xs sm:text-sm text-flash/85 leading-relaxed">
                  {rule.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Section 4: Founder Note placeholder (scrapbook post-it vibe) */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-flash text-ink p-6 sm:p-8 rounded-2xl border-4 border-ink shadow-[6px_6px_0px_#C6FF3D] space-y-4 relative"
        >
          {/* Polaroid tape mark representation */}
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-28 h-6 bg-cyber/40 border border-ink/20 rotate-1 shadow-sm" />

          <div className="flex items-center space-x-2 pt-2">
            <Heart className="w-5 h-5 text-coral fill-coral" />
            <span className="font-marker text-sm uppercase tracking-widest text-ink">
              a note from the founders
            </span>
          </div>

          <h3 className="font-archivo text-lg sm:text-xl text-ink uppercase tracking-tight">
            DEAR DANCERS,
          </h3>

          <div className="font-space text-xs sm:text-sm text-ink/80 space-y-3 leading-relaxed">
            <p>
              We run these events because we care about the magic that happens when people disconnect from screens and connect with rhythm. This isn&apos;t about chasing clout or making a buck; it&apos;s about curating a memory box of nights you look back on in ten years.
            </p>
            <p>
              When you get the coordinate text, you&apos;re not just buying a ticket. You&apos;re signing up to bring energy, respect the space, and join the crew. Let&apos;s keep it special.
            </p>
          </div>

          <div className="pt-2 flex justify-between items-end border-t border-ink/10">
            <span className="font-marker text-xs text-magenta tracking-wide uppercase">
              alex &amp; sam, founders
            </span>
            <span className="font-space font-medium text-[9px] text-ink/40 uppercase">
              est. 2024
            </span>
          </div>
        </motion.section>

      </div>
    </div>
  );
}
