export const Logo = ({ dark = false, className = "" }) => {
  const ink = dark ? "#FCFBF8" : "#1A1918";
  return (
    <a
      href="#top"
      data-testid="brand-logo"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span className="relative inline-flex h-10 w-10 items-center justify-center">
        <svg viewBox="0 0 48 48" className="h-10 w-10">
          <defs>
            <linearGradient id="gdlogo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EAD39C" />
              <stop offset="55%" stopColor="#C5A059" />
              <stop offset="100%" stopColor="#A37E3A" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="22" fill="none" stroke="url(#gdlogo)" strokeWidth="1.4" />
          <path
            d="M24 8 L27.6 19.2 L39 19.2 L29.7 26.1 L33.3 37.3 L24 30.4 L14.7 37.3 L18.3 26.1 L9 19.2 L20.4 19.2 Z"
            fill="url(#gdlogo)"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className="font-heading text-2xl font-semibold tracking-tight"
          style={{ color: ink }}
        >
          Golden<span className="italic text-gradient-gold"> Decor</span>
        </span>
        <span
          className="font-body text-[9px] uppercase tracking-[0.34em]"
          style={{ color: dark ? "#8f8b82" : "#8a877f" }}
        >
          Weddings & Events
        </span>
      </span>
    </a>
  );
};
