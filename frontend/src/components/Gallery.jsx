import { ArrowUpRight } from "lucide-react";
import { GALLERY } from "../photos";

const settings = [
  {
    heading: "A ceremony by the sea",
    description: "Look through the centre of the beachfront mandap in the first photo. The flowers sit along the canopy and the pink drapes frame the water. At a coastal venue, try standing where the couple will sit at the same hour as the ceremony. Check whether either of you will face the sun. Turning the seating by a few degrees can keep the view and give everyone a more comfortable afternoon.",
    link: "mandaps",
    label: "Explore wedding mandaps",
  },
  {
    heading: "Haldi on the lawn",
    description: "A yellow sash on each chair can carry the colour of the marigolds all the way to the back row. For a morning Haldi, choose a shaded spot for the couple and leave room on both sides for relatives to approach. If you’re planning Mehndi in the same garden, set aside low tables for the artists and a few seats with armrests where guests can wait for the henna to dry.",
    link: "haldi-mehndi",
    label: "See Haldi and Mehndi decor",
  },
  {
    heading: "The reception stage",
    description: "Compare the ivory arches with the stage under crystal chandeliers. The arches draw the eye towards the couple, while the hanging lights carry the design down the aisle. Before choosing a backdrop, check the ceiling height and measure the sofa you’ll use. Mark its outline on the floor so you can see how much room remains for family photographs and where guests can step on and off the stage.",
    link: "receptions",
    label: "Browse reception stages",
  },
];

const Tile = ({ item, index }) => {
  return (
    <div
      data-reveal=""
      data-testid={`gallery-tile-${index}`}
      className={`group relative overflow-hidden rounded-2xl ${item.span} ${item.h}`}
    >
      <div className="gd-parallax absolute inset-x-0 -top-[10%] h-[120%]">
        <img
          src={item.preview}
          srcSet={item.srcSet}
          sizes="auto, 100vw"
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
          alt={item.label}
          className={`h-full w-full scale-105 object-cover transition-transform ease-out [transition-duration:900ms] group-hover:scale-100 ${item.positionClass ?? ""}`}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70" />
      <div className="absolute bottom-5 left-5 flex items-center gap-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <span className="h-px w-8 bg-[#EAD39C]" />
        <span className="font-body text-xs uppercase tracking-[0.25em] text-[#FCFBF8]">
          {item.label}
        </span>
      </div>
    </div>
  );
};

export const Gallery = () => {
  return (
    <section id="gallery" className="relative bg-[#F3F1EC] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-12 lg:px-16">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-14 bg-[#C5A059]" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#785922]">
                Selected Work
              </span>
            </div>
            <h2 className="font-heading text-4xl font-light leading-[1.05] tracking-tight text-[#1A1918] sm:text-5xl lg:text-6xl">
              Wedding decor ideas from <span className="italic text-gradient-gold">Mangaluru.</span>
            </h2>
          </div>
          <p className="max-w-sm font-body text-base leading-relaxed text-[#5C5A56]">
            See how Golden Decor uses flowers, fabric and light in different spaces. Pick a setting below to explore more photos from our celebrations.
          </p>
        </div>

        <div className="grid auto-rows-min grid-cols-1 gap-4 md:grid-cols-12 lg:gap-6">
          {GALLERY.map((item, i) => (
            <Tile key={i} item={item} index={i} />
          ))}
        </div>
        <div className="mt-14 grid gap-10 border-t border-[#C5A059]/40 pt-12 lg:grid-cols-3 lg:gap-12">
          {settings.map(({ heading, description, link, label }) => (
            <article key={link} className="flex flex-col items-start">
              <h3 className="font-heading text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                {heading}
              </h3>
              <p className="mb-5 mt-4 max-w-prose font-body leading-relaxed text-[#5C5A56]">
                {description}
              </p>
              <a className="mt-auto inline-flex items-center gap-2 py-2 font-body text-sm font-semibold text-[#785922] underline underline-offset-4" href={`/gallery/#${link}`}>
                {label} <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </article>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <a href="/gallery/" className="inline-flex items-center gap-4 rounded-full bg-[#1A1918] px-8 py-4 font-body text-xs font-semibold uppercase tracking-[0.2em] text-[#FCFBF8] transition-colors hover:bg-[#785922]">
            More Photos <ArrowUpRight size={18} className="text-[#EAD39C]" />
          </a>
        </div>
      </div>
    </section>
  );
};
