import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { CONTACT } from "../data";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Film", href: "#film" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const menu = useRef(null);

  useEffect(() => {
    const closeOutside = event => {
      if (!menu.current.contains(event.target)) menu.current.open = false;
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="main-navbar"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500 ${
        scrolled
          ? "border-b border-[#E6E2D6] bg-[#FCFBF8]/80 py-3 backdrop-blur-xl"
          : "border-b border-transparent py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-6 sm:px-12 lg:px-16">
        <Logo />

        <div className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className="group relative font-body text-sm font-medium text-[#1A1918]/80 transition-colors duration-300 hover:text-[#1A1918]"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#C5A059] transition-[width] duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-lets-talk"
            className="hidden rounded-full bg-[#1A1918] px-6 py-3 font-body text-sm font-medium text-[#FCFBF8] transition-colors duration-300 hover:bg-[#C5A059] hover:text-[#0D0C0A] sm:inline-block"
          >
            Let&apos;s Talk
          </a>

          <details
            className="group relative lg:hidden"
            ref={menu}
            onKeyDown={event => {
              if (event.key === "Escape") {
                menu.current.open = false;
                menu.current.querySelector("summary").focus();
              }
            }}
          >
            <summary
              data-testid="mobile-menu-trigger"
              aria-label="Navigation menu"
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-[#E6E2D6] bg-[#FCFBF8] text-[#1A1918] [&::-webkit-details-marker]:hidden"
            >
              <Menu size={18} className="group-open:hidden" />
              <X size={18} className="hidden group-open:block" />
            </summary>
            <div
              data-testid="mobile-menu-content"
              className="absolute right-0 top-full mt-2 max-h-[65vh] w-56 overflow-y-auto rounded-2xl border border-[#E6E2D6] bg-[#FCFBF8]/95 p-2 font-body text-sm shadow-md backdrop-blur-xl"
            >
              {LINKS.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => { menu.current.open = false; }}
                  data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                  className="block rounded-xl px-4 py-3 hover:bg-[#F3F1EC]"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => { menu.current.open = false; }}
                className="block rounded-xl px-4 py-3 font-semibold text-[#785922] hover:bg-[#F3F1EC]"
              >
                WhatsApp Us
              </a>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
};
