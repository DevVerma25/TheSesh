"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Mail, ShieldAlert, ArrowRight } from "lucide-react";
import { InstagramIcon } from "@/components/SocialIcons";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    instagram: "",
    inviteCode: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setStatus("loading");

    // Simulate form submission
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", instagram: "", inviteCode: "" });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="w-full bg-ink text-flash pb-24 px-6 md:px-12 pt-12 sm:pt-20">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Info & Vibe */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="font-marker text-coral text-lg sm:text-xl tracking-widest uppercase block transform -rotate-1 origin-left"
            >
              list access only
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-archivo text-4xl sm:text-5xl md:text-6xl tracking-tight text-flash uppercase leading-none"
            >
              JOIN THE
              <br />
              <span className="text-magenta neon-shadow-magenta">LIST.</span>
            </motion.h1>
          </div>

          <div className="font-space text-sm sm:text-base text-flash/80 space-y-4 leading-relaxed">
            <p>
              We don&apos;t announce party coordinates on public feeds. The location, door codes, and ticketing links are sent out via private drop alerts to verified list members only.
            </p>
            <p>
              Fill out the coordinate form. Verified submissions receive drop notifications 48 hours before doors open.
            </p>
          </div>

          {/* Socials / Direct details */}
          <div className="space-y-4 pt-4 border-t-2 border-plum">
            <span className="font-archivo text-xs tracking-widest text-cyber uppercase block">
              Direct Channels
            </span>

            {/* Email link */}
            <Link
              href="mailto:party@thesesh.co"
              className="flex items-center space-x-3 text-flash/80 hover:text-magenta transition-colors duration-200"
            >
              <Mail className="w-5 h-5" />
              <span className="font-space text-sm sm:text-base font-medium">party@thesesh.co</span>
            </Link>

            {/* Instagram link */}
            <Link
              href="https://instagram.com/thesesh.co"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 text-flash/80 hover:text-magenta transition-colors duration-200"
            >
              <InstagramIcon className="w-5 h-5" />
              <span className="font-space text-sm sm:text-base font-medium">@thesesh.co</span>
            </Link>
          </div>

          {/* Verification Warning Card */}
          <div className="bg-plum/30 border border-plum p-4 rounded-xl flex items-start space-x-3 max-w-sm">
            <ShieldAlert className="w-5 h-5 text-coral flex-shrink-0 mt-0.5" />
            <p className="font-space text-xs text-flash/70 leading-relaxed">
              DMs are checked regularly, but drop entries are strictly compiled via the list. Sharing invites is prohibited.
            </p>
          </div>
        </div>

        {/* Right Side: Form / Iframe Wrapper */}
        <div className="lg:col-span-7 bg-plum/20 p-6 sm:p-8 rounded-2xl border-4 border-ink shadow-[8px_8px_0px_#0E0B12] relative">
          
          {/* 
            TODO: To swap out this interactive mockup form with a real Google Form 
            or Mailchimp iframe embed, comment out the <form> below and insert your iframe:
            
            <iframe 
              src="https://docs.google.com/forms/d/e/1FAIpQLSe-xxxxxx/viewform?embedded=true" 
              width="100%" 
              height="800" 
              className="border-0 bg-transparent rounded-lg"
              title="RSVP Form"
            >
              Loading…
            </iframe>
          */}

          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-plum pb-4">
              <span className="font-archivo text-lg sm:text-xl uppercase text-flash">
                Coordinate Signup
              </span>
              <Sparkles className="w-5 h-5 text-lime" />
            </div>

            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-4"
                >
                  <span className="font-marker text-4xl text-lime block transform -rotate-2">
                    locked in!
                  </span>
                  <p className="font-space text-sm text-flash/90 max-w-sm mx-auto leading-relaxed">
                    Check your inbox and stay close to your phone. Drop alerts will be sent out as soon as the next coordinate drops.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Name field */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="name" className="font-space font-medium text-xs tracking-wider uppercase text-cyber">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Jordan Miller"
                      required
                      className="w-full px-4 py-3 bg-ink border-2 border-plum text-flash placeholder:text-flash/30 rounded-xl font-space text-sm focus:border-magenta focus:ring-1 focus:ring-magenta outline-none transition-all duration-200"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="email" className="font-space font-medium text-xs tracking-wider uppercase text-cyber">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. jordan@gmail.com"
                      required
                      className="w-full px-4 py-3 bg-ink border-2 border-plum text-flash placeholder:text-flash/30 rounded-xl font-space text-sm focus:border-magenta focus:ring-1 focus:ring-magenta outline-none transition-all duration-200"
                    />
                  </div>

                  {/* Instagram handle */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="instagram" className="font-space font-medium text-xs tracking-wider uppercase text-cyber">
                      Instagram Handle
                    </label>
                    <input
                      type="text"
                      id="instagram"
                      name="instagram"
                      value={formData.instagram}
                      onChange={handleChange}
                      placeholder="e.g. @jordanmiller"
                      className="w-full px-4 py-3 bg-ink border-2 border-plum text-flash placeholder:text-flash/30 rounded-xl font-space text-sm focus:border-magenta focus:ring-1 focus:ring-magenta outline-none transition-all duration-200"
                    />
                  </div>

                  {/* Invite code */}
                  <div className="flex flex-col space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="inviteCode" className="font-space font-medium text-xs tracking-wider uppercase text-cyber">
                        Referral / Invite Code
                      </label>
                      <span className="font-marker text-[10px] text-coral lowercase">
                        optional but helps
                      </span>
                    </div>
                    <input
                      type="text"
                      id="inviteCode"
                      name="inviteCode"
                      value={formData.inviteCode}
                      onChange={handleChange}
                      placeholder="e.g. SESH-9921"
                      className="w-full px-4 py-3 bg-ink border-2 border-plum text-flash placeholder:text-flash/30 rounded-xl font-space text-sm focus:border-magenta focus:ring-1 focus:ring-magenta outline-none transition-all duration-200"
                    />
                  </div>

                  {/* Submit button */}
                  <div className="pt-4">
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02, rotate: -0.5 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={status === "loading"}
                      className="w-full py-4 bg-magenta text-ink hover:bg-lime border-2 border-ink rounded-xl font-space font-bold tracking-widest uppercase transition-all duration-200 flex items-center justify-center space-x-2 text-sm sm:text-base shadow-[4px_4px_0px_#C6FF3D] hover:shadow-[4px_4px_0px_#FF2E88]"
                    >
                      <span>{status === "loading" ? "COMPILING..." : "SUBMIT ACCESS REQUEST"}</span>
                      {status !== "loading" && <ArrowRight className="w-4 h-4" />}
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
