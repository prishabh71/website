// Keep the full frame in the gallery and use lighter copies for smaller displays.
const photo = (src, label, width, height, preview = src) => ({
  src, label, width, height, preview,
});

function upload(name, label, width = 1350, height = 1800) {
  const full = `/gallery/${name}.webp`;
  const preview = `/gallery/${name}-small.webp`;
  const previewWidth = Math.round(width * 840 / Math.max(width, height));
  return {
    ...photo(full, label, width, height, preview),
    srcSet: `${preview} ${previewWidth}w, ${full} ${width}w`,
  };
}

export const photos = {
  seafront: photo("/hero/h1b.jpeg", "Pink mandap by the sea", 1080, 718),
  backwater: photo("/decor/palm.jpeg", "White mandap on the backwaters", 1130, 1400),
  garden: photo("/hero/h1.jpeg", "Woven bench and tropical flowers", 1080, 1079),
  mehndi: photo("/decor/maroon.webp", "Maroon mehndi backdrop", 1050, 1400),
  ivory: photo("/hero/h5.webp", "Ivory arches and cascading flowers", 1920, 1080),
  courtyard: photo("/hero/h2.jpeg", "Courtyard reception under string lights", 1600, 1074),
  sailboat: upload("sailboat-stage", "Sailboat stage on the beach"),
  entrance: upload("brass-and-botanical-entrance", "Carved doorway with brass and greenery", 1800, 1350),
  welcome: photo("/gallery/welcome-wall.webp", "Wedding welcome wall with trailing vines", 1024, 576),
  tables: upload("palm-garden-tables", "Garden dining under the palms"),
  lounge: upload("velvet-lounge", "Red velvet lounge with brass lamps"),
  chandelier: photo("/gallery/chandelier-stage.webp", "Flower-lined stage with chandeliers", 1024, 576),
  violin: photo("/gallery/live-violin.webp", "Live violin performance", 1024, 576),
};

export const COLLECTIONS = [
  {
    id: "mandaps",
    title: "Mandaps & Ceremonies",
    photos: [photos.seafront, photos.backwater],
  },
  {
    id: "haldi-mehndi",
    title: "Haldi & Mehndi",
    photos: [photos.mehndi, photos.garden],
  },
  {
    id: "receptions",
    title: "Stages & Receptions",
    photos: [photos.ivory, photos.sailboat, photos.courtyard, photos.chandelier],
  },
  {
    id: "entrances",
    title: "Entrances & Details",
    photos: [photos.entrance, photos.welcome],
  },
  {
    id: "seating",
    title: "Tables & Lounges",
    photos: [photos.tables, photos.lounge],
  },
];

export const GALLERY = [
  { ...photos.garden, span: "md:col-span-7 md:row-span-2", h: "h-[420px] md:h-full" },
  { ...photos.ivory, span: "md:col-span-5", h: "h-[300px]" },
  { ...photos.entrance, span: "md:col-span-5", h: "h-[300px]" },
  { ...photos.sailboat, span: "md:col-span-4", h: "h-[320px]" },
  { ...photos.lounge, span: "md:col-span-4", h: "h-[320px]" },
  { ...photos.tables, span: "md:col-span-4", h: "h-[320px]" },
  { ...photos.mehndi, span: "md:col-span-6", h: "h-[520px]" },
  { ...photos.backwater, span: "md:col-span-6", h: "h-[520px]" },
];
