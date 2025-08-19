"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
// Only images are used for partners; we no longer import icons.

/**
 * A simple horizontal scroller for partner logos or names.  It uses the
 * `marquee` keyframe defined in tailwind.config.js to animate the list
 * of partners from right to left.  Duplicate content creates an
 * infinite loop.  Hovering pauses the scroll.
 */
export default function PartnersCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  // Start the marquee animation once mounted.  We no longer pause on hover.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.classList.add("animate-marquee");
  }, []);

  // Partner logos to display.  Only SVG/PNG files are used for consistency.
  const partners = [
    { src: "/partners/dior.svg", alt: "Dior" },
    { src: "/partners/chanel.svg", alt: "Chanel" },
    { src: "/partners/louis_vuitton.svg", alt: "Louis Vuitton" },
    { src: "/partners/givenchy.svg", alt: "Givenchy" },
    { src: "/partners/lancome.svg", alt: "Lancôme" },
    { src: "/partners/loreal.svg", alt: "L'Oréal" },
    { src: "/partners/ysl.svg", alt: "Yves Saint Laurent" },
    { src: "/partners/rituals.png", alt: "Rituals" },
  ];
  const items = [...partners, ...partners];

  return (
      <div className="overflow-hidden py-12 bg-white/[0.02]">
      <h2 className="container text-2xl md:text-3xl font-playfair font-bold text-white mb-6">
        <span className="italic">Ils</span> nous font confiance
      </h2>
      <div
        ref={containerRef}
        className="flex gap-10 whitespace-nowrap items-center justify-start will-change-transform"
      >
        {items.map((partner, idx) => (
          <div
            key={idx}
            className="flex items-center justify-center px-6 py-3 rounded-2xl border border-white/15 bg-white/[0.03] backdrop-blur-md"
          >
            <Image
              src={partner.src}
              alt={partner.alt}
              width={80}
              height={40}
              className="h-6 w-auto grayscale opacity-80"
            />
          </div>
        ))}
      </div>
    </div>
  );
}