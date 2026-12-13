import { photos } from "./photos.mjs";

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
  googleBusiness: "https://share.google/KaTddiM9f5IS1Ys3s",
  maps: "https://www.google.com/maps/search/?api=1&query=Valencia+Church+Rd+Kankanady+Mangaluru",
};

export const SERVICES = [
  {
    no: "01",
    title: "Wedding Planning & Coordination",
    desc: "We plan the order of your wedding day with your family and suppliers. If the ceremony and reception take place at different venues, we allow time for travel, photos and a change of clothes.",
    intro:
      "Sit back and soak it all in. Our planners map every ritual, vendor and minute into a flawless timeline — so your only job on the big day is to celebrate while we run the show behind the scenes.",
    waText:
      "Hi Golden Decor! I'm interested in your Wedding Planning & Coordination service. Could you share the details and availability?",
    images: [photos.tables, photos.lawnCeremony, photos.floralWelcome],
    accentClass: "bg-[var(--gd-emerald)]",
  },
  {
    no: "02",
    title: "Stage & Event Decor",
    desc: "We design the mandap, reception stage, entrance and tables around your venue. For a stage that will double as a family portrait backdrop, tell us how many people need to stand together.",
    intro:
      "Floral ceilings, draped mandaps and statement backdrops. We transform any venue into a world your guests will never forget from the very moment they walk in.",
    waText:
      "Hi Golden Decor! I'd love to discuss Event Decor for my celebration. What themes and packages do you offer?",
    images: [photos.roseMandap, photos.pastelCanopy, photos.blushStage],
    accentClass: "bg-[var(--gd-fuchsia)]",
  },
  {
    no: "03",
    title: "Concept Design",
    desc: "Bring a fabric swatch, an invitation or a photo of a flower you love. We use these details to build a mood board that shows how the colours, textures and floral arrangements will work together.",
    intro:
      "Every celebration deserves its own signature. We craft a bespoke theme, colour palette and mood board designed entirely around your story — a look that is unmistakably yours.",
    waText:
      "Hi Golden Decor! I want a custom Concept & Design theme for my event. Can we talk through some ideas?",
    images: [photos.sailboat, photos.sunflowerHaldi, photos.marigoldCart],
    accentClass: "bg-[var(--gd-marigold)]",
  },
  {
    no: "04",
    title: "Sound & Light",
    desc: "We plan microphones, music and lighting for the ceremony, speeches and dance floor. A warm wash across the stage keeps faces clear in photographs while coloured lights pick out the backdrop.",
    intro:
      "Immersive stage lighting, ambient washes and crystal-clear sound — engineered by our own technicians to set the perfect mood for every entrance, speech and first dance.",
    waText:
      "Hi Golden Decor! I'd like details on your Sound & Light setup for my event.",
    images: [photos.chandelier, photos.lanternWalkway, photos.candlelitLounge],
    accentClass: "bg-[var(--gd-gold)]",
  },
  {
    no: "05",
    title: "Entertainment",
    desc: "Choose a DJ or live musicians for your celebration. We work out when the performers need the stage, where to place their equipment and how to cue family dances and speeches.",
    intro:
      "Live performers, curated DJs and show-stopping acts. We program entertainment that keeps every guest — young and old — on their feet from the first beat to the last.",
    waText:
      "Hi Golden Decor! I'm looking for Entertainment options for my function. What acts can you arrange?",
    images: [photos.violin],
    accentClass: "bg-[var(--gd-fuchsia)]",
  },
  {
    no: "06",
    title: "Luxury Cars with Drivers",
    desc: "Plan your wedding arrival in a chauffeured car with flowers to match the ceremony. Share your pickup point, the venue entrance and any stops for photographs so we can coordinate the journey.",
    intro:
      "Arrive like royalty. Chauffeur-driven premium cars, elegantly adorned, for grand entrances and effortless, comfortable transfers for you and your family.",
    waText:
      "Hi Golden Decor! I'm interested in your Luxury Cars with Drivers. Are they available on my date?",
    images: [],
    accentClass: "bg-[var(--gd-emerald)]",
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
    poster: photos.garden.preview,
    title: "Floral Detailing",
    tag: "Concept",
  },
];

export const HERO_IMAGES = [
  photos.beachfront,
  photos.garden,
  photos.ivory,
  photos.seafront,
  photos.courtyard,
  photos.beachStage,
];
