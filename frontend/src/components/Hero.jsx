import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Marquee from "react-fast-marquee";
import { ArrowDownRight } from "lucide-react";
import { HERO_VIDEO, HERO_IMAGES, CONTACT } from "../data";

const line = {
  hidden: { y: "110%" },
  show: (i) => ({
    y: "0%",
    transition: { duration: 1, delay: 0.35 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const Line = ({ children, i }) => (
  <span className="gd-reveal-mask">
    <motion.span variants={line} custom={i} initial="hidden" animate="show" className="block">
      {children}
    </motion.span>
  </span>
);

const HeroSlideshow = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setIdx((v) => (v + 1) % HERO_IMAGES.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden" data-testid="hero-slideshow" aria-hidden="true">
      <AnimatePresence mode="sync">
        <motion.img
          key={idx}
          src={HERO_IMAGES[idx]}
          alt=""
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.6, ease: "easeInOut" }, scale: { duration: 6, ease: "linear" } }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </AnimatePresence>
      {/* Light festive wash to keep dark text readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#FCFBF8]/95 via-[#FCFBF8]/78 to-[#FCFBF8]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#FCFBF8] via-transparent to-[#FCFBF8]/30" />
    </div>
  );
};

export const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden pt-28">
      <HeroSlideshow />

      {/* soft radial festive glow */}
      <div
        className="pointer-events-none absolute -right-40 top-10 z-0 h-[560px] w-[560px] rounded-full opacity-40 blur-[120px]"
        style={{ background: "radial-gradient(circle, #EAD39C 0%, rgba(240,148,31,0.25) 45%, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-[1500px] px-6 pt-10 sm:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8 flex items-center gap-4"
        >
          <span className="h-px w-14 bg-[#C5A059]" />
          <span className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#A37E3A]">
            Luxury Weddings & Events · Mangaluru
          </span>
        </motion.div>

        <h1 className="font-heading text-[15vw] font-light leading-[0.86] tracking-tighter text-[#1A1918] sm:text-[13vw] lg:text-[10.5rem]">
          <Line i={0}>Crafting</Line>

          <span className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Line i={1}>
              <span className="italic text-gradient-gold">everlasting</span>
            </Line>
            {/* video inside inline pill mask */}
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative inline-block h-[10vw] w-[26vw] shrink-0 overflow-hidden rounded-full border border-[#C5A059]/40 align-middle shadow-[0_10px_40px_rgba(0,0,0,0.12)] lg:h-[7rem] lg:w-[19rem]"
            >
              <video
                data-testid="hero-inline-video"
                src={HERO_VIDEO}
                poster="https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?crop=entropy&cs=srgb&fm=jpg&q=85&w=800"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="h-full w-full object-cover"
              />
            </motion.span>
          </span>

          <Line i={2}>
            <span className="flex items-end gap-4">
              memories
              <ArrowDownRight
                className="mb-3 hidden h-10 w-10 text-[#C5A059] lg:block"
                strokeWidth={1.2}
              />
            </span>
          </Line>
        </h1>

        <div className="mt-12 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.9 }}
            className="max-w-md font-body text-base leading-relaxed text-[#3d3b37] lg:col-span-5 lg:text-lg"
          >
            From the first spark of an idea to the last dance, Golden Decor designs
            immersive celebrations — decor, lighting, entertainment and chauffeured
            luxury — woven into one seamless, unforgettable experience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.9 }}
            className="flex flex-wrap gap-4 lg:col-span-7 lg:justify-end"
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
          </motion.div>
        </div>
      </div>

      {/* Editorial marquee */}
      <div className="relative z-10 mt-16 border-y border-[#E6E2D6] bg-[#F3F1EC]/70 py-5 backdrop-blur-sm lg:mt-24">
        <Marquee speed={45} gradient={false} autoFill>
          {["Mangaluru", "Valencia", "Luxury Weddings", "Event Decor", "Sound & Light", "Entertainment", "Chauffeured Cars"].map(
            (t, i) => (
              <span key={i} className="mx-8 inline-flex items-center gap-8 font-body text-sm uppercase tracking-[0.25em] text-[#5C5A56]">
                {t}
                <span className="text-[#C5A059]">✦</span>
              </span>
            )
          )}
        </Marquee>
      </div>
    </section>
  );
};
