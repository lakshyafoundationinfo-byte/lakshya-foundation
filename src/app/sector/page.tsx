"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { skillSectors } from "@/data/siteData";

function SectorContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") || "";
  const sector = skillSectors.find((s) => s.slug === slug) ?? null;

  return (
    <>
      <PageHeader
        title={sector ? sector.name : "All Skill Sectors"}
        subtitle={
          sector ? sector.short : "Explore industry-aligned skill development sectors."
        }
      />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {sector ? (
            <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-700 dark:bg-navy-800">
              <img
                src={sector.image}
                alt={sector.name}
                className="h-72 w-full object-cover"
              />
              <div className="p-8">
                <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                  Skill Sector
                </span>
                <h2 className="mt-3 font-heading text-2xl font-bold text-navy-800 dark:text-white">
                  {sector.name}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {sector.overview}
                </p>

                <h3 className="mt-6 font-heading text-lg font-bold text-navy-800 dark:text-white">
                  Key Job Roles / Training Areas
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
                  {sector.roles.map((role) => (
                    <li key={role}>{role}</li>
                  ))}
                </ul>

                <p className="mt-5 text-sm text-slate-700 dark:text-slate-200">
                  <strong>Typical Eligibility:</strong> {sector.eligibility}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={
                      selected.slug === "retail"
                        ? "https://rasci.in/"
                        : "https://nsdcindia.org/"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    {selected.slug === "retail" ? "Visit RASCI Portal" : "Visit NSDC Portal"}
                  </a>
                  <Link
                    href="/sector"
                    className="rounded-md border border-navy-800 px-6 py-2.5 text-sm font-semibold text-navy-800 transition hover:bg-navy-800 hover:text-white dark:border-slate-400 dark:text-slate-200 dark:hover:bg-white dark:hover:text-navy-900"
                  >
                    View All Sectors
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skillSectors.map((item) => (
                <article
                  key={item.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-navy-800"
                >
                  <div className="h-48 w-full overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="w-fit rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                      Sector
                    </span>
                    <h3 className="mt-3 font-heading text-lg font-bold text-navy-800 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-300">
                      {item.short}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                      <span className="max-w-[55%] truncate">{item.eligibility}</span>
                      <Link
                        href={`/sector?slug=${item.slug}`}
                        className="rounded-md border border-navy-800 px-3 py-1.5 text-xs font-semibold text-navy-800 transition hover:bg-navy-800 hover:text-white dark:border-slate-400 dark:text-slate-200 dark:hover:bg-white dark:hover:text-navy-900"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function SectorPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-slate-500">
          Loading sector details...
        </div>
      }
    >
      <SectorContent />
    </Suspense>
  );
}
