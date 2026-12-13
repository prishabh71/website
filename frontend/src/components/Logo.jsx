export const Logo = ({ dark = false, href = "#top", className = "" }) => {
  return (
    <a
      href={href}
      data-testid="brand-logo"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <img
        src="/golden-decor-logo-144.webp"
        width="48"
        height="48"
        alt="Golden Decor logo"
        className="h-12 w-12 rounded-full object-cover ring-1 ring-[#C5A059]/40 transition-transform duration-500 group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span className="font-heading text-2xl font-semibold tracking-tight">
          <span className={dark ? "text-[#EFB90C]" : "text-[#886217]"}>Golden</span>{" "}
          <span className={dark ? "text-[#FCFBF8]" : "text-[#111111]"}>Decor</span>
        </span>
        <span
          className={`font-body text-[9px] uppercase tracking-[0.34em] ${dark ? "text-[#8f8b82]" : "text-[#111111]"}`}
        >
          Wedding &amp; Events
        </span>
      </span>
    </a>
  );
};
