import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { trainingCenters } from "@/data/siteData";

export const metadata = {
  title: "Training Centers | Lakshya Foundation",
  description: "Find Lakshya Foundation training centers across districts and talukas.",
};

export default function CentersPage() {
  return (
    <>
      <PageHeader
        title="Training Centers"
        subtitle="Locate our authorized training centers equipped for practical learning."
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
          {trainingCenters.map((center) => (
            <article
              key={center.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-navy-800"
            >
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={center.image}
                  alt={center.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="w-fit rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                  {center.badge}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-navy-800 dark:text-white">
                  {center.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  <strong className="text-navy-800 dark:text-slate-100">Facilities:</strong>{" "}
                  {center.facilities}
                </p>
                <p className="mt-1 flex-1 text-sm text-slate-600 dark:text-slate-300">
                  <strong className="text-navy-800 dark:text-slate-100">Location:</strong>{" "}
                  {center.location}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  <span>Status: {center.status}</span>
                  <Link
                    href="/contact"
                    className="rounded-md border border-navy-800 px-3 py-1.5 text-xs font-semibold text-navy-800 transition hover:bg-navy-800 hover:text-white dark:border-slate-400 dark:text-slate-200 dark:hover:bg-white dark:hover:text-navy-900"
                  >
                    Contact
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
