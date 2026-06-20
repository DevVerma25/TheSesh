import React from "react";

interface MarqueeTickerProps {
  reverse?: boolean;
  bg?: string;
  textColor?: string;
}

export default function MarqueeTicker({
  reverse = false,
  bg = "bg-magenta",
  textColor = "text-ink",
}: MarqueeTickerProps) {
  const phrase = "next sesh dropping soon · no two nights alike · rsvp only · curated guest lists · ";
  const content = Array(6).fill(phrase);

  return (
    <div
      className={`w-full overflow-hidden border-y-2 border-ink py-2.5 sm:py-3.5 uppercase font-archivo font-bold text-xs sm:text-sm tracking-wider select-none ${bg} ${textColor}`}
    >
      <div className="flex w-[200%]">
        {/* Track 1 */}
        <div
          className={`flex w-1/2 justify-around whitespace-nowrap transition-transform duration-300 hover:[animation-play-state:paused] motion-reduce:!animate-none ${
            reverse ? "animate-marquee-reverse" : "animate-marquee"
          }`}
        >
          {content.map((txt, idx) => (
            <span key={`t1-${idx}`} className="mx-3 sm:mx-4">
              {txt}
            </span>
          ))}
        </div>
        {/* Track 2 */}
        <div
          className={`flex w-1/2 justify-around whitespace-nowrap transition-transform duration-300 hover:[animation-play-state:paused] motion-reduce:!animate-none ${
            reverse ? "animate-marquee-reverse" : "animate-marquee"
          }`}
          aria-hidden="true"
        >
          {content.map((txt, idx) => (
            <span key={`t2-${idx}`} className="mx-3 sm:mx-4">
              {txt}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
