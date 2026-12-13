// The gallery and the image sitemap share this list of full-size photos.
// Keep full-resolution URLs for the lightbox and sitemap, with smaller WebP
// copies for cards. A few portrait originals are narrower than 800px.
function photo(src, label, width, height) {
  const name = src.split("/").pop().split(".")[0];
  const base = `/responsive/${name}`;
  const preview = `${base}.webp`;
  return {
    src, label, width, height, preview,
    srcSet: `${base}-480.webp 480w, ${preview} ${Math.min(width, 800)}w`,
    thumb: `${base}-thumb.webp`,
  };
}

function upload(name, label, width = 1350, height = 1800) {
  return photo(`/gallery/${name}.webp`, label, width, height);
}

export const photos = {
  beachfront: upload("beachfront-wedding", "Pink wedding mandap and guest tables overlooking the beach", 1080, 718),
  pinkMandap: upload("pink-mandap", "Pink drapes and flowers on the seaside mandap", 1080, 718),
  seafront: photo("/hero/h1b.jpeg", "Pink drapes and a floral canopy framing the sea at sunset", 1080, 718),
  seasideAisle: upload("seaside-aisle", "White floral aisle beneath the palms by the sea", 1170, 1452),
  backwater: photo("/decor/palm.jpeg", "White mandap on the backwaters", 1130, 1400),
  roseMandap: upload("rose-mandap", "Lakeside mandap with cascading red and pink roses", 1170, 1455),
  gardenMandap: upload("garden-mandap", "White garden mandap with pastel flowers", 720, 1280),
  lawnCeremony: upload("lawn-ceremony", "Lawn seating and a flower-lined aisle to the mandap", 720, 1280),

  sunflowerHaldi: upload("sunflower-haldi", "Sunflower canopy and yellow Haldi drapes", 1080, 1208),
  haldiLawn: upload("haldi-lawn", "Yellow Haldi seating and colourful parasols on the lawn", 1280, 854),
  gardenSeating: upload("garden-seating", "Yellow and pink seating under garden bunting", 814, 1280),
  marigoldCart: upload("marigold-cart", "White cart with marigolds and yellow drapes", 1141, 1800),
  mehndiPalms: upload("mehndi-palms", "Pink and yellow Mehndi lounge beneath the palms", 960, 1280),
  garden: photo("/hero/h1.jpeg", "Woven bench against a tropical floral wedding backdrop", 1080, 1079),
  mehndi: photo("/decor/maroon.webp", "Maroon mehndi backdrop", 1050, 1400),

  pastelCanopy: upload("pastel-canopy", "Floral arches under a pastel reception canopy", 960, 1280),
  blushStage: upload("blush-floral-stage", "Blush sofa beneath a floral arch and chandelier", 960, 1280),
  sailboat: upload("sailboat-stage", "Sailboat stage on the beach"),
  goldenReception: upload("golden-reception", "Indoor reception with a patterned aisle and gold stage", 914, 1280),
  chandelier: photo("/gallery/chandelier-stage.webp", "Flower-lined aisle leading to a wedding stage under crystal chandeliers", 1024, 576),
  ivory: photo("/hero/h5.webp", "Illuminated wedding stage with ivory arches and white flowers", 1920, 1080),
  courtyard: photo("/hero/h2.jpeg", "Wedding reception seating under courtyard string lights", 1600, 1074),

  beachStage: photo("/hero/h4.webp", "Sailboat backdrop and purple flowers on a beach wedding stage", 1440, 1920),

  lanternWalkway: upload("lantern-walkway", "Lanterns and string lights along the entrance walkway"),
  roseArch: upload("rose-arch", "Rose-covered entrance arch with crystal chandeliers"),
  ganesha: upload("ganesha", "Ganesha with white garlands and marigold petals", 1263, 1800),
  floatingMarigolds: upload("floating-marigolds", "Floating marigolds beside the colonnade", 1170, 1462),
  floralWelcome: upload("floral-welcome-sign", "Floral welcome sign beside woven cane panels", 1354, 1800),
  redWelcome: upload("red-rose-welcome", "Red rose welcome display with gold candelabras", 1280, 720),
  entrance: upload("brass-and-botanical-entrance", "Carved doorway with brass and greenery", 1800, 1350),
  welcome: photo("/gallery/welcome-wall.webp", "Wedding welcome wall with trailing vines", 1024, 576),

  chandelierTable: upload("chandelier-table", "Garden table with a chandelier under the palms", 1170, 1457),
  tables: upload("palm-garden-tables", "Garden dining under the palms"),
  candlelitLounge: upload("candlelit-lounge", "Evening garden lounge with a gold candle wall", 720, 1280),
  lounge: upload("velvet-lounge", "Red velvet lounge with brass lamps"),
  violin: photo("/gallery/live-violin.webp", "Live violin performance", 1024, 576),
};

export const COLLECTIONS = [
  {
    id: "mandaps",
    title: "Mandaps & Ceremonies",
    photos: [
      photos.beachfront, photos.pinkMandap, photos.seafront, photos.seasideAisle,
      photos.backwater, photos.roseMandap, photos.gardenMandap, photos.lawnCeremony,
    ],
  },
  {
    id: "haldi-mehndi",
    title: "Haldi & Mehndi",
    photos: [
      photos.sunflowerHaldi, photos.haldiLawn, photos.gardenSeating, photos.marigoldCart,
      photos.mehndiPalms, photos.garden, photos.mehndi,
    ],
  },
  {
    id: "receptions",
    title: "Stages & Receptions",
    photos: [
      photos.pastelCanopy, photos.blushStage, photos.sailboat, photos.goldenReception,
      photos.chandelier, photos.ivory, photos.courtyard,
    ],
  },
  {
    id: "entrances",
    title: "Entrances & Details",
    photos: [
      photos.lanternWalkway, photos.roseArch, photos.ganesha, photos.floatingMarigolds,
      photos.floralWelcome, photos.redWelcome, photos.entrance, photos.welcome,
    ],
  },
  {
    id: "seating",
    title: "Tables & Lounges",
    photos: [photos.chandelierTable, photos.tables, photos.candlelitLounge, photos.lounge],
  },
];

export const GALLERY = [
  { ...photos.beachfront, span: "md:col-span-12", h: "w-full aspect-[3/2] md:aspect-[2/1]", positionClass: "object-[center_75%]" },
  { ...photos.garden, span: "md:col-span-7 md:row-span-2", h: "h-[420px] md:h-full" },
  { ...photos.ivory, span: "md:col-span-5", h: "h-[300px]" },
  { ...photos.entrance, span: "md:col-span-5", h: "h-[300px]" },
  { ...photos.sailboat, span: "md:col-span-4", h: "h-[320px]" },
  { ...photos.lounge, span: "md:col-span-4", h: "h-[320px]" },
  { ...photos.tables, span: "md:col-span-4", h: "h-[320px]" },
  { ...photos.mehndi, span: "md:col-span-6", h: "h-[520px]" },
  { ...photos.backwater, span: "md:col-span-6", h: "h-[520px]" },
];
