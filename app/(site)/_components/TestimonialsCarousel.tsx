"use client";

import { useRef, useEffect } from "react";
import { Star } from "lucide-react";

/**
 * A horizontally scrolling carousel for client testimonials.  It uses CSS
 * marquee animations defined in tailwind.config.js to continuously slide
 * testimonial cards from right to left.  Duplicate content is rendered
 * twice to create a seamless loop.  Hovering pauses the animation.
 */
export default function TestimonialsCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Kick off the marquee animation.  We no longer pause on hover so the
  // testimonials are always moving and no text overlap occurs.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.classList.add("animate-marquee");
  }, []);

  // Define a small collection of testimonials.  These can be expanded or
  // replaced with real client feedback later.
  const testimonials = [
    {
      quote: "Wave Agency nous a accompagné de A à Z. Un partenaire créatif et réactif pour la refonte de notre identité et de notre e‑commerce.",
      author: "Julien, CEO de Musc Intime",
    },
    {
      quote: "Grâce à leur expertise en automatisation IA et marketing digital, nous avons doublé notre chiffre d'affaires en trois mois.",
      author: "Sarah, Fondatrice de The One Store",
    },
    {
      quote: "Une équipe passionnée qui maîtrise autant le branding que l'événementiel. Nos clients ont été bluffés.",
      author: "Omar, Manager de Luxury Car",
    },
    {
      quote: "Design, performance et accompagnement humain : Wave Agency coche toutes les cases pour booster votre business.",
      author: "Léa, Responsable Marketing chez Chez Vict'Or",
    },
  ];

  // Duplicate array to allow seamless looping of marquee content
  const items = [...testimonials, ...testimonials];

  return (
    <div className="overflow-hidden py-12">
      <h2 className="container text-2xl md:text-4xl font-playfair font-bold text-white mb-6">
        Ce qu'ils disent de nous
      </h2>
      <div
        ref={containerRef}
        className="whitespace-nowrap flex gap-6 will-change-transform"
      >
        {items.map((t, idx) => (
          <div
            key={idx}
            className="min-w-[360px] md:min-w-[500px] rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm text-left text-sm md:text-base text-zinc-300"
          >
            {/* Display a static rating and five stars to reinforce social proof */}
            <div className="flex items-center gap-1 mb-2">
              <span className="text-lg font-semibold text-white">5,0</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-brand-400" />
                ))}
              </div>
            </div>
            <p className="mb-3 italic text-white/90 leading-relaxed">“{t.quote}”</p>
            <p className="font-semibold text-brand-400">{t.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}