"use client";

import { useState, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { SectionContent } from "@/lib/types";

interface Slide {
  image: string;
  title: string;
  description: string;
}

interface Props {
  content: SectionContent;
}

export default function Carousel({ content }: Props) {
  const raw = (content.slides as SectionContent[]) || [];
  const slides: Slide[] = raw.map((s) => ({
    image: (s.image as string) || "",
    title: (s.title as string) || "",
    description: (s.description as string) || "",
  }));

  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number>(0);

  const prev = useCallback(() => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1)), [slides.length]);
  const next = useCallback(() => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1)), [slides.length]);

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function onTouchEnd(e: React.TouchEvent) {
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) < 30) return;
    if (dx < 0) next(); else prev();
  }

  if (!slides.length) return null;

  const slide = slides[current];

  return (
    <section
      className="relative w-full overflow-hidden bg-slate-900 select-none"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Image */}
      <div className="relative min-h-[520px]">
        {slide.image ? (
          <img
            src={slide.image}
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-800 to-slate-900" />
        )}
        <div className="absolute inset-0 bg-black/40" />

        {/* Text overlay */}
        <div className="relative z-10 flex flex-col items-center justify-end h-full min-h-[520px] pb-20 px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{slide.title}</h2>
          {slide.description && (
            <p className="mt-3 text-base md:text-lg text-white/75 max-w-xl">{slide.description}</p>
          )}
        </div>
      </div>

      {/* Arrows */}
      <button
        onClick={prev}
        aria-label="Önceki slayt"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        aria-label="Sonraki slayt"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`${i + 1}. slayta git`}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              i === current ? "bg-white w-5" : "bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
