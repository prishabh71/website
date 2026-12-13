const CHAPTERS = [
  {
    no: "01",
    title: "Your ceremony, your traditions.",
    body: "Tell us about your rituals, your favourite colours and the people who will join you on stage. We use those details to plan the seating, the flowers and the way you’ll make your entrance. If parents or grandparents will join you for a blessing, we can keep a short, clear path from their seats to the mandap.",
  },
  {
    no: "02",
    title: "Let the venue guide the design.",
    body: "A seaside mandap can frame the horizon with a few stems of white flowers. In a large hall, a canopy of warm lights can bring the tables and stage together. When you visit the venue, take a photo from the doorway and another from the back row. Those two views help us decide how high the flowers should sit and where you’ll need extra light.",
  },
  {
    no: "03",
    title: "From ceremony to reception.",
    body: "As the ceremony gives way to the reception, our team coordinates the flowers, sound checks, lighting and car arrivals. For example, if you want to reuse the ceremony flowers on the stage, we’ll first check which arrangements can move and how much time the change will take. Your family can stay with the guests while the room is prepared.",
  },
];

export const Manifesto = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-[#0D0C0A] py-24 text-[#FCFBF8] sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1500px] px-6 sm:px-12 lg:px-16">
        <div className="mb-16 flex items-center gap-4">
          <span className="h-px w-14 bg-[#C5A059]" />
          <h2 className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#C5A059]">
            How Golden Decor plans your wedding
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-24">
          {/* Sticky rotating ornament */}
          <div className="relative hidden lg:col-span-4 lg:block">
            <div className="sticky top-32">
              <div className="gd-ornament relative">
                <svg viewBox="0 0 240 240" className="h-72 w-72">
                  <defs>
                    <linearGradient id="mgold" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#EAD39C" />
                      <stop offset="100%" stopColor="#A37E3A" />
                    </linearGradient>
                  </defs>
                  {[...Array(12)].map((_, i) => (
                    <ellipse
                      key={i}
                      cx="120"
                      cy="120"
                      rx="26"
                      ry="112"
                      fill="none"
                      stroke="url(#mgold)"
                      strokeWidth="0.8"
                      opacity="0.55"
                      transform={`rotate(${i * 15} 120 120)`}
                    />
                  ))}
                  <circle cx="120" cy="120" r="12" fill="url(#mgold)" />
                </svg>
              </div>
              <p className="mt-10 max-w-xs font-heading text-2xl italic leading-snug text-[#EAD39C]">
                “A celebration should feel like a memory even while it&apos;s happening.”
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            {CHAPTERS.map((c, i) => (
              <div
                key={c.no}
                data-reveal=""
                data-testid={`manifesto-chapter-${c.no}`}
                className={`flex flex-col gap-6 border-t border-[#FCFBF8]/12 py-12 md:flex-row md:gap-12 ${
                  i === CHAPTERS.length - 1 ? "border-b" : ""
                }`}
              >
                <span className="font-heading text-6xl font-light text-transparent lg:text-8xl [-webkit-text-stroke:1px_#C5A059]">
                  {c.no}
                </span>
                <div className="flex-1">
                  <h3 className="font-heading text-3xl font-light leading-tight text-[#FCFBF8] lg:text-5xl">
                    {c.title}
                  </h3>
                  <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-[#FCFBF8]/60">
                    {c.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
