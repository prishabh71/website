import { Plus } from "lucide-react";
import { CONTACT } from "../data";

const questions = [
  {
    title: "What should we share for a wedding decor quote?",
    answer: <>Send your date, venue, guest count and the functions you have in mind. Tell us which spaces need decoration and share a budget range if you have one. A photo of the hall or lawn helps us understand the space. You can also pick two or three examples from our <a href="/gallery/">wedding gallery</a> and tell us what you like about each.</>,
  },
  {
    title: "How do we choose a mandap for a beach or garden wedding?",
    answer: <>Start with the view from the last row of seats. A light floral canopy can leave the sea or garden visible behind the ceremony. A fuller frame of roses draws attention to the couple. For an outdoor wedding in coastal Karnataka, check the direction of the sun, wind exposure and the venue’s covered alternative before choosing drapes. Compare <a href="/gallery/#mandaps">mandaps and ceremony layouts</a>.</>,
  },
  {
    title: "Can our Haldi, Mehndi and reception have different looks?",
    answer: <>Yes. You could pair marigolds and yellow seating for a morning Haldi with a colourful Mehndi lounge, then use softer flowers and candlelight for the reception. Repeating a fabric, flower or accent colour can tie the settings together. If two functions share a venue, let us know how much time is available between them for changing the decor.</>,
  },
  {
    title: "What should we check when visiting a venue?",
    answer: <>Ask when suppliers can enter, which fixtures can support flowers or lighting, and where power is available. Walk the route from the entrance to the stage. Allow space for older guests to move between the ceremony, dining and lounge areas. Our <a href="/wedding-decor-checklist.pdf">printable decor checklist</a> has room for your notes.</>,
  },
  {
    title: "Can we arrange music, lighting and transport together?",
    answer: <>Yes. Share the times for arrivals, rituals, speeches and performances. We can coordinate stage lighting, sound, live entertainment and chauffeured cars around that schedule. For a reception with a DJ or musicians, check the venue’s sound limits and closing time so the final set fits comfortably into the evening.</>,
  },
  {
    title: "Where can we meet Golden Decor in Mangaluru?",
    answer: <>Our address is <a href={CONTACT.maps}>{CONTACT.address}</a>. Call <a href={`tel:+${CONTACT.phonesRaw[0]}`}>{CONTACT.phones[0]}</a> or <a href={CONTACT.whatsapp}>message us on WhatsApp</a> to discuss your date and arrange a visit. Bring a floor plan if you have one, along with any colours or family traditions you want to include.</>,
  },
];

export function PlanningGuide() {
  return (
    <section id="planning" aria-labelledby="planning-heading" className="scroll-mt-20 border-y border-[#E6E2D6] bg-[#FCFBF8] py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1500px] gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:px-16">
        <div className="lg:col-span-5">
          <p className="mb-6 flex items-center gap-4 font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#785922]">
            <span className="h-px w-14 bg-[#C5A059]" />Planning notes
          </p>
          <h2 id="planning-heading" className="font-heading text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Plan your wedding in <span className="italic text-gradient-gold">Mangaluru.</span>
          </h2>
          <p className="mt-5 max-w-md font-body leading-relaxed text-[#5C5A56]">
            Before comparing wedding decor quotes, ask your venue which items come with the space.
            A hall may include a stage and chairs, while a garden may need a platform, lighting and a covered area for rain.
            A list of what’s already available helps you decide where to spend your budget.
          </p>
          <p className="mb-7 mt-4 max-w-md font-body leading-relaxed text-[#5C5A56]">
            Take our checklist on your next visit. Fill it in on your phone or print a copy for each venue.
          </p>
          <a className="inline-block rounded-full bg-[#1A1918] px-6 py-4 font-body text-sm text-white hover:bg-[#785922]" href="/wedding-decor-checklist.pdf">
            Wedding decor checklist (PDF)
          </a>
        </div>
        <div className="border-t border-[#DCD5C9] lg:col-span-7">
          {questions.map(({ title, answer }) => (
            <details key={title} className="group border-b border-[#DCD5C9]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-6 font-heading text-2xl font-medium leading-tight sm:text-3xl [&::-webkit-details-marker]:hidden">
                {title}
                <Plus aria-hidden="true" className="shrink-0 text-[#99722F] transition-transform group-open:rotate-45" strokeWidth={1.5} />
              </summary>
              <p className="max-w-2xl pb-7 font-body leading-relaxed text-[#5C5A56] [&_a]:text-[#785922] [&_a]:underline [&_a]:underline-offset-4">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
