import { GalleryPage } from "./components/GalleryPage";
import { useEffect } from "react";
import "@/App.css";
import Lenis from "@studio-freight/lenis";
import { PlanningGuide } from "@/components/PlanningGuide";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { VideoShowcase } from "@/components/VideoShowcase";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { WhatsAppFAB } from "@/components/WhatsAppFAB";

function App({ pathname }) {
  if (["/gallery", "/gallery/"].includes(pathname)) {
    return <GalleryPage />;
  }
  return <HomePage />;
}

function HomePage() {
  useEffect(() => {
    if (window.location.hash === "#gallery") {
      document.getElementById("gallery")?.scrollIntoView({ behavior: "instant" });
    }
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !window.IntersectionObserver) return;

    // One observer for all the below-the-fold entrances. Static content
    // remains visible when scripts or animations are unavailable.
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("gd-arrive");
        observer.unobserve(target);
      }
    });
    document.querySelectorAll("[data-reveal]").forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="App gd-noise">
      <Navbar />
      <main>
        <Hero />
        <Manifesto />
        <Services />
        <Gallery />
        <VideoShowcase />
        <Testimonials />
        <PlanningGuide />
      </main>
      <Contact />
      <WhatsAppFAB />
    </div>
  );
}

export default App;
