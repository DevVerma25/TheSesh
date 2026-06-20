export interface EventData {
  id: string;
  title: string;
  date: string; // ISO date for sorting/counting
  displayDate: string; // User-facing date e.g. "SATURDAY, JUL 18"
  location: string;
  description: string;
  color: "magenta" | "lime" | "cyber" | "coral";
  status: "rsvp only" | "few spots left" | "sold out" | "archived" | "";
  formUrl: string;
  isPast: boolean;
  stickers: string[]; // types of shapes to draw in the sticker graphic
}

export const EVENTS: EventData[] = [
  {
    id: "flashback-99",
    title: "FLASHBACK '99",
    date: "2026-07-18T22:00:00.000Z",
    displayDate: "SATURDAY, JUL 18",
    location: "THE BASEMENT, BROOKLYN",
    description: "Dust off your low-rise denim and loaded disposable cameras. An unapologetic night of Y2K anthems, eurodance, hip-hop, and hard flash photography. Wear shiny things. Act ironic.",
    color: "magenta",
    status: "few spots left",
    formUrl: "https://forms.google.com/your-form-id-1", // TODO: Replace with real Google Form RSVP link
    isPast: false,
    stickers: ["flash", "camera", "sparkle"],
  },
  {
    id: "neon-jungle",
    title: "NEON JUNGLE",
    date: "2026-08-08T22:00:00.000Z",
    displayDate: "SATURDAY, AUG 08",
    location: "THE GREENHOUSE, QUEENS",
    description: "UV-reactive leaves, blacklights, heavy bass, and tropical heat. Techno, house, and jungle beats pumping under a glass dome. Glow-in-the-dark stamp at the door.",
    color: "lime",
    status: "rsvp only",
    formUrl: "https://forms.google.com/your-form-id-2", // TODO: Replace with real Google Form RSVP link
    isPast: false,
    stickers: ["leaf", "star", "swirl"],
  },
  {
    id: "cyber-vamp",
    title: "CYBER VAMP",
    date: "2026-08-29T22:30:00.000Z",
    displayDate: "SATURDAY, AUG 29",
    location: "THE LOFT, LOWER EAST SIDE",
    description: "Late-night synthwave and dark electro. Blade-runner vibes, blood-red lighting, leather overlays, and heavy bass. VIP access only via list approval.",
    color: "cyber",
    status: "rsvp only",
    formUrl: "https://forms.google.com/your-form-id-3", // TODO: Replace with real Google Form RSVP link
    isPast: false,
    stickers: ["bolt", "moon", "cross"],
  },
  {
    id: "cherry-bomb",
    title: "CHERRY BOMB",
    date: "2026-09-19T21:00:00.000Z",
    displayDate: "SATURDAY, SEP 19",
    location: "THE ROOFTOP, EAST VILLAGE",
    description: "End of summer blowout. Punk-rock meets electronic trash pop. Red lights, cherry-flavored shots, and high-energy garage sets. The night we won't talk about tomorrow.",
    color: "coral",
    status: "rsvp only",
    formUrl: "https://forms.google.com/your-form-id-4", // TODO: Replace with real Google Form RSVP link
    isPast: false,
    stickers: ["cherry", "skull", "heart"],
  },
  // THE ARCHIVE (Past Events)
  {
    id: "disco-dust",
    title: "DISCO DUST",
    date: "2026-05-16T22:00:00.000Z",
    displayDate: "SATURDAY, MAY 16",
    location: "STUDIO 88, BROOKLYN",
    description: "House edits of classic 70s tracks, glitter cannons, and retro vinyl sets. A sweating, dancing testament to the golden age of nightlife.",
    color: "magenta",
    status: "sold out",
    formUrl: "",
    isPast: true,
    stickers: ["discoball", "wave", "sparkle"],
  },
  {
    id: "velvet-underground",
    title: "VELVET ROOM",
    date: "2026-04-18T22:00:00.000Z",
    displayDate: "SATURDAY, APR 18",
    location: "THE VAULT, LOWER EAST SIDE",
    description: "Deep underground house, red velvet curtains, and low candles. An exclusive, intimate night focused on pure audio fidelity and community vibes.",
    color: "cyber",
    status: "sold out",
    formUrl: "",
    isPast: true,
    stickers: ["eye", "crown", "spiral"],
  },
  {
    id: "acid-lab",
    title: "ACID LAB",
    date: "2026-03-07T22:00:00.000Z",
    displayDate: "SATURDAY, MAR 07",
    location: "THE BOILER ROOM, BUSHWICK",
    description: "A hard, high-tempo journey through 303 basslines, acid techno, and strobe lights. No photos allowed, camera lenses taped at the entrance.",
    color: "lime",
    status: "sold out",
    formUrl: "",
    isPast: true,
    stickers: ["smiley", "bolt", "warning"],
  },
];
