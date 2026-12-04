import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { courses } from "@/data/siteData";

export const metadata = {
  title: "Our Courses | Lakshya Foundation",
  description: "Explore skill development and vocational training courses offered by Lakshya Foundation.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        title="Our Courses"
        subtitle="Industry-relevant skill development programs designed for career growth."
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
          {courses.map((course) => (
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
      </section>
    </>
  );
}
