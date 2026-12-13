import { useRef, useState, useEffect } from "react";
import { Play, Pause } from "lucide-react";
import { VIDEOS, WEDDING_FILM } from "../data";
import { photos } from "../photos";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "./ui/dialog";

function WeddingFilm() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          data-testid="video-card-0"
          aria-label={`Play Wedding Film ${WEDDING_FILM.title}`}
          className="group relative h-[360px] overflow-hidden rounded-2xl border border-white/10 text-left md:col-span-6 md:row-span-2 md:h-[520px]"
        >
          <img
            src={photos.chandelier.preview}
            srcSet={photos.chandelier.srcSet}
            sizes="auto, (min-width: 768px) 50vw, 100vw"
            alt={photos.chandelier.label}
            width={photos.chandelier.width}
            height={photos.chandelier.height}
            decoding="async"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-transparent to-transparent p-6">
            <span>
              <span className="block font-body text-[10px] uppercase tracking-[0.3em] text-[#EAD39C]">Wedding Film</span>{" "}
              <span className="block font-heading text-2xl">{WEDDING_FILM.title}</span>
            </span>
            <span className="grid h-12 w-12 place-items-center rounded-full border border-white/30 bg-black/30 transition-colors group-hover:bg-[#C5A059] group-hover:text-black">
              <Play size={18} />
            </span>
          </span>
        </button>
      </DialogTrigger>
      <DialogContent aria-describedby={undefined} className="max-w-[min(96vw,1100px)] gap-3 border-0 bg-[#1A1918] p-3 text-white">
        <DialogTitle className="px-2 font-heading text-xl">{WEDDING_FILM.title}</DialogTitle>
        <video
          src={WEDDING_FILM.src}
          poster={WEDDING_FILM.poster}
          aria-label={WEDDING_FILM.title}
          className="aspect-video max-h-[75dvh] w-full"
          controls
          autoPlay
          playsInline
        />
      </DialogContent>
    </Dialog>
  );
}

const VideoCard = ({ v, index }) => {
  const ref = useRef(null);
  const wrapRef = useRef(null);
  const videoControls = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const preview = v.src.replace("/videos/", "/responsive/");
    let autoplay = !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !navigator.connection?.saveData;

    const load = () => {
      // The poster and video both wait until this card enters the viewport.
      if (!video.poster) video.poster = v.poster;
      if (!video.src) video.src = preview;
    };
    const toggle = () => {
      if (video.paused) {
        load();
        autoplay = true;
        video.play().catch(() => setPlaying(false));
      } else {
        autoplay = false;
        video.pause();
      }
    };
    const onVisibility = ([entry]) => {
      if (!entry.isIntersecting) {
        video.pause();
        return;
      }
      load();
      if (autoplay) video.play().catch(() => setPlaying(false));
    };
    videoControls.current = toggle;
    if (!window.IntersectionObserver) {
      load();
      return;
    }
    const observer = new IntersectionObserver(onVisibility);
    observer.observe(wrapRef.current);
    return () => observer.disconnect();
  }, [v]);

  return (
    <div
      ref={wrapRef}
      data-reveal=""
      data-testid={`video-card-${index}`}
      className="group relative h-[250px] overflow-hidden rounded-2xl border border-[#FCFBF8]/10 md:col-span-6"
    >
      <video
        ref={ref}
        aria-label={v.title}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        muted
        loop
        playsInline
        preload="none"
        className="h-full w-full object-cover transition-transform [transition-duration:900ms] group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
        <div>
          <span className="font-body text-[10px] uppercase tracking-[0.3em] text-[#EAD39C]">
            {v.tag}
          </span>
          <p className="mt-1 font-heading text-2xl font-light text-[#FCFBF8]">{v.title}</p>
        </div>
        <button
          onClick={() => videoControls.current?.()}
          data-testid={`video-toggle-${index}`}
          aria-label={playing ? "Pause video" : "Play video"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FCFBF8]/30 bg-black/30 text-[#FCFBF8] backdrop-blur-md transition-colors duration-300 hover:bg-[#C5A059] hover:text-[#0D0C0A]"
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </div>
  );
};

export const VideoShowcase = () => {
  return (
    <section id="film" className="relative overflow-hidden bg-[#0D0C0A] py-24 text-[#FCFBF8] sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-12 lg:px-16">
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-14 bg-[#C5A059]" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#C5A059]">
                In Motion
              </span>
            </div>
            <h2 className="font-heading text-4xl font-light leading-[1.05] tracking-tight text-[#FCFBF8] sm:text-5xl lg:text-6xl">
              Celebrations that <span className="italic text-gradient-gold">move</span> you.
            </h2>
          </div>
          <p className="font-body text-base leading-relaxed text-[#FCFBF8]/60 lg:col-span-4">
            A glimpse of the atmosphere we create — candlelight, colour and choreography in motion.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 lg:gap-6">
          <WeddingFilm />
          {VIDEOS.map((v, i) => (
            <VideoCard key={v.src} v={v} index={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
};
