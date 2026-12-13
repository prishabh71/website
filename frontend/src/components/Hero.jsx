import { useEffect, useState, useRef } from "react";
import { ArrowDownRight, Play, Pause } from "lucide-react";
import { HERO_IMAGES, CONTACT } from "../data";
import { photos } from "../photos";

export const Hero = () => {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [playing, setPlaying] = useState(true);
  const len = HERO_IMAGES.length;
  const [shown, setShown] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const isBeachfront = HERO_IMAGES[shown] === photos.beachfront;
  const hero = useRef(null);
  const [visible, setVisible] = useState(false);
  const touch = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) {
      setPlaying(false);
    }
    if (!window.IntersectionObserver) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(hero.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !playing || idx !== shown) return;
    const t = setTimeout(() => {
      setDir(1);
      setIdx((v) => (v + 1) % len);
    }, 5000);
    return () => clearTimeout(t);
  }, [idx, shown, len, playing, visible]);

  const onTouchStart = (e) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
  };

  const go = (delta) => {
    setDir(delta);
    setIdx((v) => (v + delta + len) % len);
  };
  const goTo = (i) => {
    setDir(i >= idx ? 1 : -1);
    setIdx(i);
  };

  return (
    <section
      ref={hero}
      id="top"
      className="relative min-h-screen w-full overflow-hidden pt-28"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Slideshow background */}
      <div className="absolute inset-0 z-0 overflow-hidden" data-testid="hero-slideshow">
        {/* Keep the outgoing photo until the incoming one loads and slides into place. */}
        {(idx === shown ? [shown] : [shown, idx]).map(i => {
          const slide = HERO_IMAGES[i];
          const beach = slide === photos.beachfront;
          const incoming = i !== shown;
          return (
            <picture
              key={i}
              aria-hidden={incoming}
              className={`absolute inset-0 ${incoming ? (loaded === i ? "gd-slide" : "invisible") : ""}`}
              data-direction={dir > 0 ? "forward" : "backward"}
              onAnimationEnd={() => setShown(i)}
            >
              {beach && <source media="(max-width: 639.98px)" srcSet="/responsive/beachfront-mobile.webp" />}
              <img
                src={slide.src}
                srcSet={beach ? undefined : `${slide.preview} 800w, ${slide.src} ${slide.width}w`}
                sizes={beach ? undefined : "100vw"}
                width={slide.width}
                height={slide.height}
                alt={slide.label}
                className={`h-full w-full object-cover ${beach ? "max-sm:object-[48%_bottom]" : ""}`}
                draggable={false}
                decoding="async"
                fetchPriority={beach ? "high" : "auto"}
                onLoad={incoming ? () => setLoaded(i) : undefined}
                onError={incoming ? () => setIdx(shown) : undefined}
              />
            </picture>
          );
        })}
        {/* Keep the headline legible while leaving the photo visible beside it. */}
        <div className="absolute inset-0 hidden sm:block bg-gradient-to-r from-[#FCFBF8]/95 via-[#FCFBF8]/55 via-40% to-[#FCFBF8]/10 to-85%" />
        <div className="absolute inset-0 hidden sm:block bg-gradient-to-t from-[#FCFBF8] via-transparent to-transparent" />
        <div
          className={`absolute inset-0 sm:hidden bg-gradient-to-b from-[#FCFBF8]/85 via-[#FCFBF8]/75 via-35% to-[#FCFBF8]/15 to-70% motion-safe:transition-opacity duration-700 ${
            isBeachfront ? "opacity-80" : ""
          }`}
        />
        <div className="absolute inset-0 sm:hidden bg-gradient-to-t from-[#FCFBF8] to-transparent to-25%" />
      </div>

      {/* soft radial festive glow */}
      <div
        className="gd-glow pointer-events-none absolute -right-40 top-10 z-0 hidden h-[560px] w-[560px] rounded-full opacity-30 blur-[120px] sm:block"
      />

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 pt-10 sm:px-12 lg:px-16">
        <h1 className="mb-8 flex items-center gap-4">
          <span className="h-px w-14 bg-[#C5A059]" />
          <span className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#785922]">
            Wedding Planning & Stage Decor in Mangaluru
          </span>
        </h1>

        <p className="font-heading text-[15vw] font-semibold leading-[0.86] tracking-tighter text-[#141312] sm:font-light sm:text-[13vw] sm:text-[#1A1918] lg:text-[10.5rem]">
          <span className="block">Crafting</span>{" "}
          <span className="block italic text-gradient-gold">everlasting</span>{" "}
          <span className="flex items-end gap-4">
            memories
            <ArrowDownRight
              className="mb-3 hidden h-10 w-10 text-[#C5A059] lg:block"
              strokeWidth={1.2}
            />
          </span>
        </p>

        <div className="mt-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <p className="max-w-md rounded-2xl bg-[rgba(252,251,248,0.78)] px-4 py-3 font-body text-base font-medium leading-relaxed text-[#201e1a] backdrop-blur-[2px] sm:rounded-none sm:bg-transparent sm:px-0 sm:py-0 sm:font-normal sm:text-[#3d3b37] sm:backdrop-blur-none lg:col-span-5 lg:text-lg"
          >
            Golden Decor plans luxury weddings and events in Mangaluru. From a floral
            mandap by the sea to the lights for your first dance, we bring each
            part of your celebration together.
          </p>

          <div className="flex flex-wrap gap-4 lg:col-span-7 lg:justify-end"
          >
            <a
              href="#services"
              data-testid="hero-explore-btn"
              className="rounded-full bg-[#1A1918] px-8 py-4 font-body text-sm font-medium text-[#FCFBF8] transition-colors duration-300 hover:bg-[#C5A059] hover:text-[#0D0C0A]"
            >
              Explore Our Craft
            </a>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-plan-btn"
              className="rounded-full border border-[#1A1918]/25 bg-[#FCFBF8]/60 px-8 py-4 font-body text-sm font-medium text-[#1A1918] backdrop-blur-sm transition-colors duration-300 hover:border-[#C5A059] hover:text-[#A37E3A]"
            >
              Plan Your Event
            </a>
          </div>
        </div>

        {/* Slide controls */}
        <div className="mt-12 flex items-center gap-6">
          <div className="flex items-center" data-testid="hero-slide-dots">
            {HERO_IMAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                data-testid={`hero-slide-dot-${i}`}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === idx ? "true" : undefined}
                className="group grid h-8 min-w-6 place-items-center rounded-full"
              >
                <span className={`h-2 rounded-full transition-all duration-300 ${
                  i === idx ? "w-9 bg-[#C5A059]" : "w-2 bg-[#1A1918]/25 group-hover:bg-[#C5A059]/60"
                }`} />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setPlaying((p) => !p)}
              data-testid="hero-slide-playpause"
              aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1A1918] text-[#FCFBF8] transition-colors duration-300 hover:bg-[#C5A059] hover:text-[#0D0C0A]"
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
        </div>
      </div>

      {/* Editorial marquee */}
      <div className="relative z-10 mt-14 border-y border-[#E6E2D6] bg-[#F3F1EC]/70 py-5 backdrop-blur-sm lg:mt-20">
        <div className="flex overflow-hidden" aria-hidden="true">
          {[0, 1].map(copy => (
            <div key={copy} className="gd-marquee flex min-w-full shrink-0 justify-around whitespace-nowrap">
              {["Mangaluru", "Valencia", "Luxury Weddings", "Event Decor", "Sound & Light", "Entertainment", "Chauffeured Cars"].map(label => (
                <span key={label} className="mx-8 inline-flex items-center gap-8 font-body text-sm uppercase tracking-[0.25em] text-[#5C5A56]">
                  {copy === 0 ? label : <span data-repeat={label} className="before:content-[attr(data-repeat)]" />}
                  <span className="text-[#C5A059]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
