import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, CONTACT } from "../data";

export const Services = () => {
  const [active, setActive] = useState(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e) => {
    const bounds = e.currentTarget.getBoundingClientRect();
    setPos({ x: e.clientX - bounds.left, y: e.clientY - bounds.top });
  };

  return (
    <section id="services" className="relative bg-[#FCFBF8] py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-12 lg:px-16">
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-14 bg-[#C5A059]" />
              <span className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#A37E3A]">
                What We Do
              </span>
            </div>
            <h2 className="font-heading text-4xl font-light leading-[1.05] tracking-tight text-[#1A1918] sm:text-5xl lg:text-6xl">
              Six crafts, <span className="italic text-gradient-gold">one</span> seamless celebration.
            </h2>
          </div>
          <p className="font-body text-base leading-relaxed text-[#5C5A56] lg:col-span-4">
            Hover a service to preview it. Every discipline is handled by our own
            in-house specialists.
          </p>
        </div>

        {/* Hover reveal list */}
        <div className="relative" onMouseMove={onMove} data-testid="services-list">
          {SERVICES.map((s, i) => (
            <motion.a
              key={s.no}
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              data-testid={`service-row-${s.no}`}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="group grid grid-cols-12 items-center gap-4 border-t border-[#E6E2D6] py-7 last:border-b"
            >
              <span className="col-span-2 font-body text-sm text-[#A37E3A] sm:col-span-1">{s.no}</span>
              <h3
                className="col-span-8 font-heading text-3xl font-light tracking-tight transition-[color,transform] duration-500 sm:col-span-9 sm:text-4xl lg:text-5xl lg:group-hover:translate-x-4"
                style={{ color: active === i ? "#A37E3A" : "#1A1918" }}
              >
                {s.title}
              </h3>
              <span className="col-span-2 flex justify-end sm:col-span-2">
                <ArrowUpRight
                  className="h-7 w-7 text-[#1A1918] transition-transform duration-500 group-hover:rotate-45 group-hover:text-[#C5A059]"
                  strokeWidth={1.3}
                />
              </span>
              <p className="col-span-12 mt-3 max-w-2xl pl-[calc(16.66%)] font-body text-sm text-[#5C5A56] sm:col-span-9 sm:col-start-2 sm:pl-0 lg:hidden">
                {s.desc}
              </p>
            </motion.a>
          ))}

          {/* Floating cursor image (desktop) */}
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ left: pos.x, top: pos.y }}
                className="pointer-events-none absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
              >
                <div className="h-72 w-56 overflow-hidden rounded-[999px_999px_16px_16px] border border-[#C5A059]/40 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
                  <img
                    src={SERVICES[active].image}
                    alt={SERVICES[active].title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 max-w-[14rem] text-center font-body text-xs leading-relaxed text-[#5C5A56]">
                  {SERVICES[active].desc}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
