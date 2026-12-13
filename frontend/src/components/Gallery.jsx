import { ArrowUpRight } from "lucide-react";
import { GALLERY } from "../photos";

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
          style={{ objectPosition: item.position }}
          className="h-full w-full scale-105 object-cover transition-transform ease-out [transition-duration:900ms] group-hover:scale-100"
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
              A gallery of <span className="italic text-gradient-gold">golden</span> moments.
            </h2>
          </div>
          <p className="max-w-sm font-body text-base leading-relaxed text-[#5C5A56]">
            Real celebrations designed and delivered by our team across Mangaluru and beyond.
          </p>
        </div>

        <div className="grid auto-rows-min grid-cols-1 gap-4 md:grid-cols-12 lg:gap-6">
          {GALLERY.map((item, i) => (
            <Tile key={i} item={item} index={i} />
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
