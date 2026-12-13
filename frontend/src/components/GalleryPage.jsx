import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { COLLECTIONS } from "../photos";
import { Logo } from "./Logo";
import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";

const filters = [{ id: "all", title: "All photos" }, ...COLLECTIONS];

function currentFilter() {
  const id = window.location.hash.slice(1);
  return filters.find((filter) => filter.id === id)?.id ?? "all";
}

function PhotoGroup({ collection, onView }) {
  return (
    <section aria-label={collection.title}>
      <div className="mb-5 flex items-center gap-2 sm:gap-4">
        <h2 className="font-heading text-2xl tracking-tight sm:text-4xl">{collection.title}</h2>
        <span className="h-px flex-1 bg-[#C5A059]/40" />
        <span className="hidden whitespace-nowrap font-body text-xs uppercase tracking-widest text-[#785922] min-[360px]:inline">
          {collection.photos.length} {collection.photos.length === 1 ? "photo" : "photos"}
        </span>
      </div>
      <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
        {collection.photos.map((photo) => (
          <a
            key={photo.src}
            href={photo.src}
            aria-label={`View ${photo.label}`}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onView(photo, event.currentTarget);
            }}
            style={{ "--ratio": photo.width / photo.height }}
            className="gallery-photo group relative overflow-hidden rounded-2xl bg-[#E6E1D6] focus-visible:outline-offset-4"
          >
            <img
              src={photo.preview}
              srcSet={photo.srcSet}
              sizes="auto, (min-width: 1240px) 620px, (min-width: 768px) 50vw, 100vw"
              alt={photo.label}
              width={photo.width}
              height={photo.height}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
            />
            <span className="absolute bottom-3 right-3 rounded-full bg-black/55 p-2.5 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <Expand size={16} />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function GalleryPage() {
  const [filter, setFilter] = useState("all");
  const [photo, setPhoto] = useState(null);
  const opener = useRef(null);
  const groups = COLLECTIONS.filter(({ id }) => filter === "all" || filter === id);
  const photos = groups.flatMap((group) => group.photos);
  const index = photos.indexOf(photo);

  useEffect(() => {
    const onChange = () => {
      setPhoto(null);
      setFilter(currentFilter());
    };
    onChange();
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const openPhoto = (item, button) => {
    opener.current = button;
    setPhoto(item);
  };

  const move = (step) => setPhoto(photos[(index + step + photos.length) % photos.length]);

  return (
    <div className="gd-noise min-h-screen bg-[#F3F1EC] text-[#1A1918]">
      <div className="mx-auto max-w-[1240px] px-5 pb-24 sm:px-12 lg:px-16">
        <header className="flex items-center justify-between border-b border-[#C5A059]/40 py-6">
          <Logo href="/" />
          <a href="/#gallery" className="flex items-center gap-2 font-body text-xs uppercase tracking-widest hover:underline">
            <ArrowLeft size={16} /> Back
          </a>
        </header>
        <main>
          <h1 className="pb-7 pt-12 text-center font-heading text-5xl font-light tracking-tight sm:pt-16 sm:text-7xl">
            Wedding decor <span className="text-gradient-gold italic">gallery.</span>
          </h1>
          <p className="mx-auto mb-9 max-w-xl text-center font-body leading-relaxed text-[#5C5A56]">
            Explore Golden Decor’s work in Mangaluru, from seaside mandaps to candlelit lounges.
            Open a photo to see the details or choose a collection for your celebration.
          </p>
          <nav aria-label="Gallery categories" className="mb-10 flex flex-wrap justify-center gap-2 sm:mb-14">
            {filters.map(({ id, title }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={filter === id ? "true" : undefined}
                className="flex min-h-11 items-center rounded-full border border-[#C5A059]/50 px-3 font-body text-xs font-semibold transition-colors hover:border-[#785922] aria-[current=true]:border-[#1A1918] aria-[current=true]:bg-[#1A1918] aria-[current=true]:text-[#FCFBF8] sm:px-5 sm:text-sm"
              >
                {title}
              </a>
            ))}
          </nav>
          <div className="space-y-14 sm:space-y-20">
            {groups.map((group) => (
              <PhotoGroup key={group.id} collection={group} onView={openPhoto} />
            ))}
          </div>
          <p className="mt-16 border-t border-[#C5A059]/40 pt-10 text-center font-body leading-relaxed text-[#5C5A56]">
            Found an idea for your venue? <a href="/#planning" className="text-[#785922] underline underline-offset-4">Read our planning tips</a>
            {" "}or <a href="/#contact" className="text-[#785922] underline underline-offset-4">contact Golden Decor</a> to discuss your date.
          </p>
        </main>
      </div>
      <Dialog open={!!photo} onOpenChange={(open) => { if (!open) setPhoto(null); }}>
        {photo && (
          <DialogContent
            aria-describedby={undefined}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              opener.current?.focus({ preventScroll: true });
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") move(-1);
              if (event.key === "ArrowRight") move(1);
            }}
            className="max-w-[96vw] border-0 bg-[#1A1918] px-2 pb-2 pt-12 text-white"
          >
            <img key={photo.src} src={photo.src} alt={photo.label} className="h-[min(75dvh,calc(100dvh-152px))] w-full object-contain" />
            <div className="flex items-center justify-between">
              <button aria-label="Previous photo" className="p-3" onClick={() => move(-1)}><ChevronLeft /></button>
              <DialogTitle className="text-center font-body text-sm font-normal" aria-live="polite">
                {photo.label} · {index + 1} / {photos.length}
              </DialogTitle>
              <button aria-label="Next photo" className="p-3" onClick={() => move(1)}><ChevronRight /></button>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
