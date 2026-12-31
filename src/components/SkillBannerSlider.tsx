"use client";

import { useEffect, useState } from "react";

const banners = [
  "/assets/banners/final-banner-1.jpg",
  "/assets/banners/skill-banner-1.jpg",
  "/assets/banners/final-banner-10.jpg",
  "/assets/banners/final-banner-2.jpg",
  "/assets/banners/final-banner-3.jpg",
  "/assets/banners/final-banner-4.jpg",
  "/assets/banners/final-banner-5.jpg",
  "/assets/banners/final-banner-7.jpg",
  "/assets/banners/final-banner-8.jpg",
  "/assets/banners/final-banner-9.jpg",
  "/assets/banners/hd-banner-1.jpg",
  "/assets/banners/hd-banner-2.jpg",
];

export default function SkillBannerSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full pb-6 pt-4">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="relative h-[340px] w-full overflow-hidden rounded-2xl bg-white shadow-md sm:h-[440px] lg:h-[500px] dark:bg-navy-900">
        <div
          className="flex h-full w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {banners.map((src, i) => (
            <div key={src} className="h-full w-full shrink-0">
              <img
                src={src}
                alt={`Skill Development Banner ${i + 1}`}
                loading="eager"
                decoding="sync"
                className="h-full w-full object-fill"
              />
            </div>
          ))}
        </div>
      </div>
      </div>

      {/* Dots placed cleanly below the banner */}
      <div className="mt-4 flex justify-center gap-2">
        {banners.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show banner ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${i === index
                ? "w-8 bg-orange-500"
                : "w-2.5 bg-slate-300 hover:bg-slate-400 dark:bg-slate-600"
              }`}
          />
        ))}
      </div>
    </section>
  );
}
