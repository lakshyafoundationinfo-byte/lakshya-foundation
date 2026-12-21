"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "@/data/siteData";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[500px] w-full overflow-hidden sm:h-[580px]">
      <div
        className="flex h-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className="relative flex h-full w-full shrink-0 items-center justify-center overflow-hidden"
          >
            <div
              className="animate-ken-burns absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${slide.image}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-navy-900/75 via-navy-900/65 to-navy-900/85" />
            <div className="relative z-10 mx-auto max-w-3xl px-4 text-center text-white">
              <span className="inline-block rounded-full border border-orange-400/40 bg-orange-500/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-orange-200">
                {slide.badge}
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                {slide.title}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-slate-200 sm:text-base">
                {slide.subtitle}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href={slide.primaryCta.href}
                  className="rounded-md bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-orange-600"
                >
                  {slide.primaryCta.label}
                </Link>
                <Link
                  href={slide.secondaryCta.href}
                  className="rounded-md border-2 border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-navy-900"
                >
                  {slide.secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Slider Dots */}
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2.5">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              idx === current ? "w-8 bg-orange-500" : "w-2.5 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
