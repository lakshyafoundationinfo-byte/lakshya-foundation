"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const showcaseSlides = [
  {
    badge: "21,000+ Trained",
    title: "Empowering Youth & Women Across Gujarat",
    description:
      "Over 21,000+ students successfully trained across leading industries with 78% placement support and career guidance.",
    stat: "21,000+",
    statLabel: "Students Trained",
    image: "/assets/showcase/indian-women-training.jpg",
    ctaText: "About Our Impact",
    ctaHref: "/about",
  },
  {
    badge: "NSDC Programs",
    title: "Residential & Non-Residential Courses",
    description:
      "Structured Short-Term (240–360 Hours) and Long-Term (480–600 Hours) job roles aligned with NSDC Sector Skill Councils.",
    stat: "12+",
    statLabel: "Job-Ready Courses",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80",
    ctaText: "Explore Courses",
    ctaHref: "/courses",
  },
  {
    badge: "100% Practical Focus",
    title: "Modern Labs & Industry-Ready Training",
    description:
      "Hands-on workshops in IT, Healthcare, Solar Energy, CNC, Retail, and Apparel taught by experienced mentors.",
    stat: "10+",
    statLabel: "Skill Sectors",
    image: "/assets/showcase/modern-labs.jpg",
    ctaText: "View All Sectors",
    ctaHref: "/sector",
  },
  {
    badge: "Ahmedabad Head Office",
    title: "Expanding Footprint Across Gujarat",
    description:
      "Visit our head office at Sardar Patel Mall, Nikol, Ahmedabad or connect with us for official program details.",
    stat: "Gujarat",
    statLabel: "Growing Network",
    image: "/assets/showcase/gujarat-network.jpg",
    ctaText: "Contact Us",
    ctaHref: "/contact",
  },
];

export default function AnimatedShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % showcaseSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = showcaseSlides[active];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
            Lakshya in Action
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 dark:text-white">
            Building Careers, Transforming Lives
          </h2>
        </div>

        <div className="mt-10 grid items-center gap-8 rounded-2xl border border-slate-200 bg-white/95 p-6 shadow-lg backdrop-blur-sm dark:border-slate-700 dark:bg-navy-800/95 lg:grid-cols-12 lg:p-8">
          {/* Left Interactive Steps */}
          <div className="space-y-3 lg:col-span-5">
            {showcaseSlides.map((slide, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={slide.badge}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`w-full rounded-xl border p-4 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-orange-500 bg-orange-50/80 shadow-sm dark:border-orange-400 dark:bg-orange-500/10"
                      : "border-slate-200 bg-slate-50/60 hover:border-slate-300 dark:border-slate-700 dark:bg-navy-900/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider ${
                        isSelected
                          ? "text-orange-600 dark:text-orange-300"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {slide.badge}
                    </span>
                    <span className="text-xs font-bold text-navy-800 dark:text-white">
                      {slide.stat}
                    </span>
                  </div>
                  <h3 className="mt-1 font-heading text-base font-bold text-navy-800 dark:text-white">
                    {slide.title}
                  </h3>
                  {isSelected && (
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {slide.description}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Animated Visual Stage — 3D Stacked Card Swipe */}
          <div className="relative overflow-hidden rounded-2xl bg-slate-100 dark:bg-navy-900 lg:col-span-7">
            <div
              className="relative h-72 w-full overflow-hidden sm:h-96"
              style={{ perspective: "1200px" }}
            >
              {showcaseSlides.map((slide, idx) => {
                const offset =
                  (idx - active + showcaseSlides.length) % showcaseSlides.length;
                const isCurrent = offset === 0;
                const isNext = offset === 1;
                const isPrev = offset === showcaseSlides.length - 1;

                let transform = "translateX(110%) scale(0.85) rotateY(-18deg)";
                let zIndex = 0;
                let opacity = 0;

                if (isCurrent) {
                  transform = "translateX(0%) scale(1) rotateY(0deg)";
                  zIndex = 30;
                  opacity = 1;
                } else if (isNext) {
                  transform = "translateX(14%) scale(0.92) rotateY(-8deg)";
                  zIndex = 20;
                  opacity = 0.45;
                } else if (isPrev) {
                  transform = "translateX(-100%) scale(0.88) rotateY(15deg)";
                  zIndex = 10;
                  opacity = 0;
                }

                return (
                  <div
                    key={slide.badge}
                    style={{
                      transform,
                      zIndex,
                      opacity,
                      transition: "all 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="absolute inset-0 overflow-hidden rounded-2xl shadow-2xl"
                  >
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                );
              })}
              <div className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-t from-navy-900/85 via-navy-900/30 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 z-40 p-6 text-white">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
                      {current.stat} {current.statLabel}
                    </span>
                    <h3 className="mt-2 font-heading text-xl font-bold sm:text-2xl">
                      {current.title}
                    </h3>
                  </div>
                  <Link
                    href={current.ctaHref}
                    className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-navy-900 shadow transition hover:bg-orange-500 hover:text-white"
                  >
                    {current.ctaText} →
                  </Link>
                </div>

                {/* Progress dots */}
                <div className="mt-4 flex gap-2">
                  {showcaseSlides.map((s, i) => (
                    <button
                      key={s.badge}
                      type="button"
                      aria-label={`Show ${s.badge}`}
                      onClick={() => setActive(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === active ? "w-8 bg-orange-500" : "w-2.5 bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
