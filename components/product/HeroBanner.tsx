"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface HeroSlide {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface HeroBannerProps {
  slides: HeroSlide[];
  autoPlayInterval?: number;
}

export default function HeroBanner({ slides, autoPlayInterval = 5000 }: HeroBannerProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!autoPlayInterval || slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [autoPlayInterval, slides.length]);

  if (slides.length === 0) return null;

  const slide = slides[index];

  function goTo(nextIndex: number) {
    setIndex((nextIndex + slides.length) % slides.length);
  }

  return (
    <section className="relative flex min-h-[320px] items-center justify-center overflow-hidden bg-gray-100 text-center">
      {slide.imageUrl && (
        <Image
          key={slide.id}
          src={slide.imageUrl}
          alt={slide.title}
          fill
          priority
          className="object-cover"
        />
      )}
      <div className="relative z-10 space-y-4 bg-white/70 p-8">
        <h1 className="text-3xl font-bold">{slide.title}</h1>
        {slide.subtitle && <p className="text-gray-600">{slide.subtitle}</p>}
        {slide.ctaLabel && slide.ctaHref && (
          <Link
            href={slide.ctaHref}
            className="inline-block rounded-md bg-black px-6 py-3 text-sm text-white"
          >
            {slide.ctaLabel}
          </Link>
        )}
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous slide"
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2 text-gray-700 hover:bg-white"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next slide"
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/80 p-2 text-gray-700 hover:bg-white"
          >
            <ChevronRight size={20} />
          </button>

          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                className={`h-2 w-2 rounded-full ${i === index ? "bg-black" : "bg-gray-300"}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
