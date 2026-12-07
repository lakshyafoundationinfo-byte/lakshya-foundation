"use client";

import { useState } from "react";
import Link from "next/link";
import { Course } from "@/data/siteData";

type FilterType = "all" | "residential" | "non-residential";

export default function CoursesClient({ courses }: { courses: Course[] }) {
  const [filter, setFilter] = useState<FilterType>("all");

  const filteredCourses =
    filter === "all"
      ? courses
      : courses.filter((course) => course.trainingType === filter);

  const tabs: { id: FilterType; label: string; sub: string }[] = [
    { id: "all", label: "All Courses", sub: "GSDM Programs" },
    { id: "residential", label: "Residential", sub: "Long Term Job Roles" },
    { id: "non-residential", label: "Non-Residential", sub: "Short Term Job Roles" },
  ];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Training Type Filter Tabs */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`flex flex-col items-center rounded-xl border px-5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "border-orange-500 bg-orange-500 text-white shadow-md"
                    : "border-slate-200 bg-white text-navy-800 hover:border-orange-300 hover:bg-orange-50 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200 dark:hover:border-orange-500/50"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] font-normal ${
                    active ? "text-orange-100" : "text-slate-500 dark:text-slate-400"
                  }`}
                >
                  {tab.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* Courses Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredCourses.map((course) => (
            <article
              key={course.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-navy-800"
            >
              <div className="h-48 w-full overflow-hidden bg-slate-100 dark:bg-navy-900">
                {course.image ? (
                  <img
                    src={course.image}
                    alt={course.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-sm font-semibold text-slate-500">
                    {course.category}
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="w-fit rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                  {course.category}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-navy-800 dark:text-white">
                  {course.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-300">
                  {course.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  <span>Duration: {course.duration}</span>
                  <Link
                    href="/contact"
                    className="rounded-md bg-orange-500 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-orange-600"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
