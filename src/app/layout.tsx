import type { Metadata } from "next";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GrainOverlay from "@/components/GrainOverlay";
import CustomCursor from "@/components/CustomCursor";
import StickyCTA from "@/components/StickyCTA";

export const metadata: Metadata = {
  title: "THE SESH | Curated, Themed House Parties",
  description:
    "An event management brand running curated, themed house parties. Exclusive, well-produced nights, custom sticker-stamp culture, and disposable-camera flash vibes. RSVP only.",
  keywords: ["The Sesh", "House Parties", "Curated Events", "Gen Z Party", "Exclusive Nightlife"],
  openGraph: {
    title: "THE SESH | Curated, Themed House Parties",
    description: "No two nights alike. RSVP only. Curated guest lists. Themed Y2K and underground house drops.",
    url: "https://thesesh.co",
    siteName: "THE SESH",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Google Fonts loaded via link tags — avoids next/font SWC requirement */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Space+Grotesk:wght@400;500&family=Permanent+Marker&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-ink text-flash">
        <GrainOverlay />
        <CustomCursor />
        <Navbar />
        <main className="flex-grow w-full relative z-10">{children}</main>
        <StickyCTA />
        <Footer />
      </body>
    </html>
  );
}
