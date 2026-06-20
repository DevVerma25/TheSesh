"use client";

import React, { useEffect, useState } from "react";
import { EVENTS } from "@/lib/events";

export default function CountdownTimer() {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  // Locate the first upcoming event
  const nextEvent = EVENTS.find((e) => !e.isPast) || EVENTS[0];
  const targetDateStr = nextEvent.date;

  useEffect(() => {
    setMounted(true);

    const calculateTimeLeft = () => {
      const difference = +new Date(targetDateStr) - +new Date();
      let newTimeLeft = { days: 0, hours: 0, minutes: 0 };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
        };
      }
      setTimeLeft(newTimeLeft);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 60000); // update every minute

    return () => clearInterval(timer);
  }, [targetDateStr]);

  const padZero = (num: number) => String(num).padStart(2, "0");

  const displayDays = mounted ? padZero(timeLeft.days) : "00";
  const displayHours = mounted ? padZero(timeLeft.hours) : "00";
  const displayMinutes = mounted ? padZero(timeLeft.minutes) : "00";

  return (
    <div className="flex flex-col items-center sm:items-start space-y-3 select-none">
      <span className="font-marker text-magenta text-lg sm:text-xl transform -rotate-1 origin-left tracking-wider">
        next drop: {nextEvent.displayDate.split(",")[1]?.trim() || "JUL 18"}
      </span>
      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Days card */}
        <div className="flex flex-col items-center">
          <div className="bg-plum border-2 border-magenta text-flash font-archivo text-4xl sm:text-6xl md:text-7xl px-4 py-2 sm:px-5 sm:py-3 rounded-xl shadow-[4px_4px_0px_#FF2E88] min-w-[70px] sm:min-w-[110px] text-center">
            {displayDays}
          </div>
          <span className="text-[10px] sm:text-xs font-space font-medium tracking-widest text-cyber uppercase mt-2">
            Days
          </span>
        </div>

        <span className="font-archivo text-2xl sm:text-5xl text-magenta animate-pulse translate-y-[-10px] sm:translate-y-[-15px]">
          :
        </span>

        {/* Hours card */}
        <div className="flex flex-col items-center">
          <div className="bg-plum border-2 border-magenta text-flash font-archivo text-4xl sm:text-6xl md:text-7xl px-4 py-2 sm:px-5 sm:py-3 rounded-xl shadow-[4px_4px_0px_#FF2E88] min-w-[70px] sm:min-w-[110px] text-center">
            {displayHours}
          </div>
          <span className="text-[10px] sm:text-xs font-space font-medium tracking-widest text-cyber uppercase mt-2">
            Hours
          </span>
        </div>

        <span className="font-archivo text-2xl sm:text-5xl text-magenta animate-pulse translate-y-[-10px] sm:translate-y-[-15px]">
          :
        </span>

        {/* Minutes card */}
        <div className="flex flex-col items-center">
          <div className="bg-plum border-2 border-magenta text-flash font-archivo text-4xl sm:text-6xl md:text-7xl px-4 py-2 sm:px-5 sm:py-3 rounded-xl shadow-[4px_4px_0px_#FF2E88] min-w-[70px] sm:min-w-[110px] text-center">
            {displayMinutes}
          </div>
          <span className="text-[10px] sm:text-xs font-space font-medium tracking-widest text-cyber uppercase mt-2">
            Mins
          </span>
        </div>
      </div>
    </div>
  );
}
