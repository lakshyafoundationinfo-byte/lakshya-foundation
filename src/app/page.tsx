"use client";

import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import ThreeHeroScene from "@/components/ThreeHeroScene";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedShowcase from "@/components/AnimatedShowcase";
import PlacementPartners from "@/components/PlacementPartners";
import { useApp } from "@/context/AppContext";
import { skillSectors } from "@/data/siteData";

export default function HomePage() {
  const { t } = useApp();

  return (
    <>
      {/* Auto-Swiping Hero Image Slider */}
      <HeroSlider />

      {/* 3D Interactive Hero Highlight Section */}
      <section className="relative overflow-hidden py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              {t.hero.badge}
            </span>
            <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-navy-800 dark:text-white sm:text-4xl">
              {t.hero.headline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t.hero.subtext}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/courses"
                className="rounded-md bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-orange-600"
              >
                {t.hero.exploreCourses}
              </Link>
              <Link
                href="/contact"
                className="rounded-md border-2 border-navy-800 px-6 py-3 text-sm font-semibold text-navy-800 transition hover:bg-navy-800 hover:text-white dark:border-slate-400 dark:text-slate-100 dark:hover:bg-slate-100 dark:hover:text-navy-900"
              >
                {t.hero.contactUs}
              </Link>
            </div>
          </div>

          {/* 3D Three.js Skill Network + Key Highlights */}
          <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-xl backdrop-blur-sm dark:border-slate-700 dark:bg-navy-800/90">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-heading text-lg font-bold text-navy-800 dark:text-white">
                {t.hero.keyHighlights}
              </h3>
            </div>

            <ThreeHeroScene />

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-3.5 text-center dark:bg-navy-900/70">
                <span className="block font-heading text-xl font-extrabold text-orange-500">
                  20+
                </span>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t.hero.skillSectors}
                </span>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 text-center dark:bg-navy-900/70">
                <span className="block font-heading text-xl font-extrabold text-orange-500">
                  100%
                </span>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t.hero.practicalFocus}
                </span>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 text-center dark:bg-navy-900/70">
                <span className="block font-heading text-xl font-extrabold text-navy-800 dark:text-white">
                  Expert
                </span>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  {t.hero.facultyMentors}
                </span>
              </div>
              <div className="rounded-xl bg-slate-50 p-3.5 text-center dark:bg-navy-900/70">
                <span className="block font-heading text-xl font-extrabold text-orange-500">
                  21,000+
                </span>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Students Trained
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ScrollReveal>
        <AnimatedShowcase />
      </ScrollReveal>

      {/* Explore Skill Sectors */}
      <ScrollReveal>
        <section className="py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              Skill Sectors
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 dark:text-white">
              Explore Training Sectors
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Choose from industry-recognized skill sectors designed to build job-ready capabilities.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skillSectors.slice(0, 8).map((sec) => (
              <article
                key={sec.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-navy-800"
              >
                <div className="h-48 w-full overflow-hidden">
                  <img
                    src={sec.image}
                    alt={sec.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                    Sector
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-navy-800 dark:text-white">
                    {sec.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-300">
                    {sec.short}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    <span className="max-w-[55%] truncate">{sec.eligibility}</span>
                    <Link
                      href={`/sector?slug=${sec.slug}`}
                      className="rounded-md border border-navy-800 px-3 py-1.5 text-xs font-semibold text-navy-800 transition hover:bg-navy-800 hover:text-white dark:border-slate-400 dark:text-slate-200 dark:hover:bg-white dark:hover:text-navy-900"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/sector"
              className="inline-block rounded-md bg-navy-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-700 dark:bg-orange-500 dark:hover:bg-orange-600"
            >
              View All Sectors
            </Link>
          </div>
        </div>
      </section>
      </ScrollReveal>

      {/* Why Choose Us / About Preview */}
      <ScrollReveal delay={100}>
        <section className="bg-slate-50 py-16 dark:bg-navy-800/50">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              About Lakshya Foundation
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 dark:text-white">
              Committed to Quality Training
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">
              Delivering practical skill development, career guidance, and accessible training programs for youth empowerment.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-navy-800">
              <h3 className="font-heading text-lg font-bold text-navy-800 dark:text-white">
                Practical Curriculum
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Hands-on training methodology tailored to current industry requirements and job roles.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-navy-800">
              <h3 className="font-heading text-lg font-bold text-navy-800 dark:text-white">
                Experienced Faculty
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Dedicated trainers and mentors supporting students throughout their learning journey.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-navy-800">
              <h3 className="font-heading text-lg font-bold text-navy-800 dark:text-white">
                Accessible Centers
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Well-equipped training centers across multiple districts and talukas.
              </p>
            </div>
          </div>
        </div>
      </section>
      </ScrollReveal>

      <ScrollReveal>
        <PlacementPartners />
      </ScrollReveal>

      {/* CTA Banner */}
      <ScrollReveal delay={150}>
        <section className="bg-gradient-to-r from-navy-900 via-navy-800 to-navy-700 py-14 text-center text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
            Explore Our Skill Development Programs
          </h2>
          <p className="mt-3 text-slate-200">
            Visit our training centers in Porbandar, Junagadh, and across our network to learn more about our courses.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-md bg-orange-500 px-7 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-orange-600"
          >
            Contact Us
          </Link>
        </div>
      </section>
      </ScrollReveal>
    </>
  );
}
