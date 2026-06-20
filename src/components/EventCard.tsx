"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { EventData } from "@/lib/events";
import { Zap, Camera, Star, Sparkles, AlertCircle, Smile, Heart, Eye } from "lucide-react";

interface EventCardProps {
  event: EventData;
}

export default function EventCard({ event }: EventCardProps) {
  const { title, displayDate, location, description, color, status, formUrl, isPast, stickers } =
    event;

  // Map theme colors to specific tailwind styles
  const colorMap = {
    magenta: {
      bg: "bg-magenta",
      text: "text-ink",
      border: "border-magenta",
      shadow: "shadow-[6px_6px_0px_#FF2E88]",
      btnHover: "hover:bg-magenta hover:text-ink",
    },
    lime: {
      bg: "bg-lime",
      text: "text-ink",
      border: "border-lime",
      shadow: "shadow-[6px_6px_0px_#C6FF3D]",
      btnHover: "hover:bg-lime hover:text-ink",
    },
    cyber: {
      bg: "bg-cyber",
      text: "text-ink",
      border: "border-cyber",
      shadow: "shadow-[6px_6px_0px_#3DDCFF]",
      btnHover: "hover:bg-cyber hover:text-ink",
    },
    coral: {
      bg: "bg-coral",
      text: "text-ink",
      border: "border-coral",
      shadow: "shadow-[6px_6px_0px_#FF6B4A]",
      btnHover: "hover:bg-coral hover:text-ink",
    },
  };

  const theme = colorMap[color] || colorMap.magenta;

  // Render sticker icons dynamically based on event data
  const renderSticker = (name: string, index: number) => {
    const sizeClasses = "w-8 h-8 sm:w-10 sm:h-10";
    const baseStickerClass =
      "absolute p-1.5 sm:p-2 bg-ink text-flash border-2 border-ink rounded-lg shadow-sm hover:scale-110 transition-transform duration-200";

    const stickerPositions = [
      { top: "10%", left: "15%", rotate: "-15deg" },
      { bottom: "15%", right: "12%", rotate: "12deg" },
      { top: "15%", right: "20%", rotate: "-8deg" },
      { bottom: "10%", left: "20%", rotate: "8deg" },
    ];

    const pos = stickerPositions[index % stickerPositions.length];

    const iconMap: Record<string, React.ReactNode> = {
      bolt: <Zap className={`${sizeClasses} text-lime fill-lime`} />,
      camera: <Camera className={`${sizeClasses} text-cyber`} />,
      star: <Star className={`${sizeClasses} text-magenta fill-magenta`} />,
      sparkle: <Sparkles className={`${sizeClasses} text-lime`} />,
      warning: <AlertCircle className={`${sizeClasses} text-coral`} />,
      smiley: <Smile className={`${sizeClasses} text-lime fill-lime`} />,
      heart: <Heart className={`${sizeClasses} text-magenta fill-magenta`} />,
      eye: <Eye className={`${sizeClasses} text-cyber`} />,
    };

    const icon = iconMap[name] || <Zap className={`${sizeClasses} text-magenta`} />;

    return (
      <div
        key={`${name}-${index}`}
        className={baseStickerClass}
        style={{
          top: pos.top,
          left: pos.left,
          right: pos.right,
          bottom: pos.bottom,
          transform: `rotate(${pos.rotate})`,
        }}
      >
        {icon}
      </div>
    );
  };

  return (
    <motion.article
      whileHover={isPast ? { y: -3 } : { y: -8, rotate: -0.5 }}
      whileTap={{ scale: 0.98 }}
      className={`bg-ink border-4 border-ink rounded-2xl overflow-hidden flex flex-col justify-between h-full transition-all duration-200 ${
        isPast ? "opacity-60 grayscale hover:grayscale-0 hover:opacity-90" : ""
      } ${isPast ? "shadow-[4px_4px_0px_#2B1B3D]" : "shadow-[8px_8px_0px_#0E0B12]"}`}
    >
      {/* Event Card Header (Graphic Placeholder) */}
      <div className={`h-48 sm:h-52 ${theme.bg} relative overflow-hidden flex items-center justify-center p-4 border-b-4 border-ink`}>
        {/* Polaroid Picture Element */}
        <div className="w-[85%] h-[80%] bg-flash border-2 border-ink rounded-lg shadow-md p-2 flex flex-col justify-between transform -rotate-2 relative">
          {/* Polaroid Snapshot Area */}
          <div className="w-full h-[78%] bg-ink relative overflow-hidden flex items-center justify-center rounded border border-ink">
            {/* Visual flash glare */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-flash/20 to-transparent pointer-events-none" />
            <span className="font-archivo text-xl sm:text-2xl text-flash/20 tracking-widest select-none uppercase">
              {title.split(" ")[0]}
            </span>

            {/* Render dynamic sticker collage */}
            {!isPast && stickers.map((stk, idx) => renderSticker(stk, idx))}
            {isPast && (
              <div className="absolute transform -rotate-12 bg-coral text-ink border-2 border-ink font-marker px-3 py-1 text-sm tracking-widest uppercase">
                Archived Sesh
              </div>
            )}
          </div>
          {/* Polaroid Caption */}
          <div className="flex items-center justify-between px-1">
            <span className="font-marker text-[9px] sm:text-[10px] text-ink/80 tracking-widest uppercase">
              {displayDate.split(",")[1]}
            </span>
            <span className="font-space font-medium text-[8px] text-ink/60 uppercase">
              #thesesh
            </span>
          </div>
        </div>

        {/* Floating status tag */}
        {status && (
          <div className="absolute top-3 right-3 bg-ink text-flash border-2 border-ink rounded px-2.5 py-1 transform rotate-3 font-marker text-xs tracking-wider uppercase">
            {status}
          </div>
        )}
      </div>

      {/* Event Details Content */}
      <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow space-y-4">
        <div className="space-y-2">
          {/* Date & Location */}
          <div className="flex flex-col space-y-1">
            <span className={`font-archivo text-sm tracking-widest uppercase ${isPast ? "text-flash/60" : "text-magenta"}`}>
              {displayDate}
            </span>
            <span className="font-space font-medium text-xs tracking-wider text-cyber uppercase">
              {location}
            </span>
          </div>

          {/* Event Title */}
          <h3 className="font-archivo text-xl sm:text-2xl tracking-tighter text-flash">
            {title}
          </h3>

          {/* Event Description */}
          <p className="font-space text-xs sm:text-sm text-flash/85 leading-relaxed pt-1">
            {description}
          </p>
        </div>

        {/* CTA RSVP / Ticket Action */}
        <div className="pt-2">
          {isPast ? (
            <div className="w-full py-2.5 bg-plum/30 border border-plum text-flash/40 text-center font-space text-xs tracking-wider uppercase rounded-xl cursor-not-allowed">
              Event Archived
            </div>
          ) : (
            <Link href={formUrl} target="_blank" rel="noopener noreferrer" passHref>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 bg-transparent border-2 border-flash text-flash font-space font-medium text-xs sm:text-sm tracking-wider uppercase rounded-xl ${theme.btnHover} transition-all duration-200`}
              >
                Reserve Your Spot
              </motion.button>
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
