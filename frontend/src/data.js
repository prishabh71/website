import { photos } from "./photos";

export const CONTACT = {
  phones: ["+91 99023 10141", "+91 89710 06663"],
  phonesRaw: ["919902310141", "918971006663"],
  address:
    "Valencia Church Rd, Valencia, Souterpet, Kankanady, Mangaluru, Karnataka 575002",
  addressShort: "Valencia, Kankanady, Mangaluru",
  instagram: "https://www.instagram.com/golden_decor_wedding",
  instagramHandle: "@golden_decor_wedding",
  facebook: "https://www.facebook.com/people/golden-Decor/100054295100758/",
  whatsapp: "https://wa.me/919902310141?text=Hi%20Golden%20Decor%2C%20I%27d%20love%20to%20plan%20an%20event%20with%20you.",
  maps: "https://www.google.com/maps/search/?api=1&query=Valencia+Church+Rd+Kankanady+Mangaluru",
};

export const SERVICES = [
  {
    no: "01",
    title: "Planning & Coordination",
    desc: "End-to-end orchestration of every ritual and moment, so you live the day instead of managing it.",
    intro:
      "Sit back and soak it all in. Our planners map every ritual, vendor and minute into a flawless timeline — so your only job on the big day is to celebrate while we run the show behind the scenes.",
    waText:
      "Hi Golden Decor! I'm interested in your Planning & Coordination service. Could you share the details and availability?",
    images: [photos.tables, photos.lawnCeremony, photos.floralWelcome],
    accent: "var(--gd-emerald)",
  },
  {
    no: "02",
    title: "Event Decor",
    desc: "Floral ceilings, draped mandaps and tablescapes built to make guests gasp the moment they arrive.",
    intro:
      "Floral ceilings, draped mandaps and statement backdrops. We transform any venue into a world your guests will never forget from the very moment they walk in.",
    waText:
      "Hi Golden Decor! I'd love to discuss Event Decor for my celebration. What themes and packages do you offer?",
    images: [photos.roseMandap, photos.pastelCanopy, photos.blushStage],
    accent: "var(--gd-fuchsia)",
  },
  {
    no: "03",
    title: "Concept & Designing",
    desc: "A signature narrative and mood board for your celebration, designed around your story and colours.",
    intro:
      "Every celebration deserves its own signature. We craft a bespoke theme, colour palette and mood board designed entirely around your story — a look that is unmistakably yours.",
    waText:
      "Hi Golden Decor! I want a custom Concept & Design theme for my event. Can we talk through some ideas?",
    images: [photos.sailboat, photos.sunflowerHaldi, photos.marigoldCart],
    accent: "var(--gd-marigold)",
  },
  {
    no: "04",
    title: "Sound & Light",
    desc: "Immersive stage lighting, ambient washes and crystal-clear audio engineered for the perfect atmosphere.",
    intro:
      "Immersive stage lighting, ambient washes and crystal-clear sound — engineered by our own technicians to set the perfect mood for every entrance, speech and first dance.",
    waText:
      "Hi Golden Decor! I'd like details on your Sound & Light setup for my event.",
    images: [photos.chandelier, photos.lanternWalkway, photos.candlelitLounge],
    accent: "var(--gd-gold)",
  },
  {
    no: "05",
    title: "Entertainment",
    desc: "Live performers, curated music and show-stopping acts that keep every guest on their feet.",
    intro:
      "Live performers, curated DJs and show-stopping acts. We program entertainment that keeps every guest — young and old — on their feet from the first beat to the last.",
    waText:
      "Hi Golden Decor! I'm looking for Entertainment options for my function. What acts can you arrange?",
    images: [photos.violin],
    accent: "var(--gd-fuchsia)",
  },
  {
    no: "06",
    title: "Luxury Cars with Drivers",
    desc: "Chauffeur-driven premium cars, elegantly adorned, for grand entrances and effortless arrivals.",
    intro:
      "Arrive like royalty. Chauffeur-driven premium cars, elegantly adorned, for grand entrances and effortless, comfortable transfers for you and your family.",
    waText:
      "Hi Golden Decor! I'm interested in your Luxury Cars with Drivers. Are they available on my date?",
    images: [],
    accent: "var(--gd-emerald)",
  },
];

export const waLink = (text) =>
  `https://wa.me/${CONTACT.phonesRaw[0]}?text=${encodeURIComponent(text)}`;

export const WEDDING_FILM = {
  src: "/videos/wedding-highlights.mp4",
  poster: photos.chandelier.src,
  title: "Wedding Highlights",
};

export const VIDEOS = [
  {
    src: "/videos/candles.mp4",
    poster: photos.lounge.preview,
    title: "Candlelit Romance",
    tag: "Decor",
  },
  {
    src: "/videos/bouquet.mp4",
    poster: photos.garden.src,
    title: "Floral Detailing",
    tag: "Concept",
  },
];

export const HERO_IMAGES = [
  photos.beachfront.src,
  photos.garden.src,
  photos.ivory.src,
  photos.seafront.src,
  photos.courtyard.src,
  "/hero/h4.webp",
];
