# Golden Decor — Luxury Weddings & Events (Mangaluru)

## Problem Statement
Festive, award-worthy marketing website for "Golden Decor" — white + gold + colourful luxury theme.
Services: Planning & Coordination, Event Decor, Concept & Designing, Sound & Light, Entertainment, Luxury Cars with Drivers.
Contact: +91 9902310141, +91 8971006663 | Valencia Church Rd, Valencia, Souterpet, Kankanady, Mangaluru, Karnataka 575002.
Instagram: www.instagram.com/golden_decor_wedding. WhatsApp + Instagram + Facebook buttons. Photo gallery + running videos on front page. Custom logo (agent-designed).

## User Choices
- No inquiry form (clickable contact buttons only)
- No Facebook URL provided (button links to FB search for the brand)
- Photo gallery + running/looping videos on front page
- Agent-created golden logo

## Architecture
- Frontend-only marketing site (React 19 + CRA/craco + Tailwind + shadcn/ui).
- Motion: framer-motion (reveals, parallax, micro-interactions), @studio-freight/lenis (smooth scroll), react-fast-marquee.
- Videos hosted locally at /app/frontend/public/videos (mixkit clips; hotlinking blocked so downloaded). Poster images as graceful fallback.
- Backend: unchanged template (no DB/API needed for this static site).

## Implemented (2026-07-31)
- Glass sticky Navbar (shadcn dropdown-menu for mobile) + custom Logo.
- Kinetic Hero: masked line-by-line reveal, inline video pill, festive glow, editorial marquee.
- Numbered Manifesto (dark section, sticky rotating ornament, scroll parallax).
- Services: hover-reveal list with floating cursor image (6 services).
- Gallery: asymmetric bento with per-tile scroll parallax + hover zoom.
- Video Showcase (dark): 3 looping videos with poster fallback + play/pause.
- Contact/Footer: big "Let's celebrate", address (maps link), 2 phones (tel + copy-to-clipboard via sonner toast), WhatsApp/Instagram/Facebook buttons.
- Floating WhatsApp FAB (pinging, glassy green).
- Fonts: Cormorant Garamond (heading), Manrope (body), Bodoni Moda (accent).

## Backlog / Next
- P1: Testimonials/reviews section; real client videos & photos to replace stock.
- P1: SEO meta tags + Open Graph + favicon with brand logo.
- P2: Multi-language (Kannada/Tulu) toggle; package/pricing tiers.
- P2: Inquiry form saved to MongoDB (if lead capture desired later).
