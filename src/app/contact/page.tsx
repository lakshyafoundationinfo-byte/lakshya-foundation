import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { siteSettings } from "@/data/siteData";

export const metadata = {
  title: "Contact Us | Lakshya Foundation",
  description: "Official contact information for Lakshya Foundation.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Reach out to Lakshya Foundation for official information and skill development program details."
      />

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          {/* Official Contact Information */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-navy-800">
            <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              Head Office
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold text-navy-800 dark:text-white">
              Official Contact Information
            </h2>
            <div className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <p>
                <strong className="text-navy-800 dark:text-white">Address:</strong>{" "}
                {siteSettings.address}
              </p>
              <p>
                <strong className="text-navy-800 dark:text-white">Contact:</strong>{" "}
                +91 {siteSettings.phone}
              </p>
              <p>
                <strong className="text-navy-800 dark:text-white">Email:</strong>{" "}
                {siteSettings.email}
              </p>
              <p>
                <strong className="text-navy-800 dark:text-white">Office Hours:</strong>{" "}
                {siteSettings.officeHours}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-slate-700">
              <Link
                href="/courses"
                className="rounded-md bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Explore Courses
              </Link>
              <Link
                href="/about"
                className="rounded-md border border-navy-800 px-5 py-2.5 text-sm font-semibold text-navy-800 transition hover:bg-navy-800 hover:text-white dark:border-slate-400 dark:text-slate-200 dark:hover:bg-white dark:hover:text-navy-900"
              >
                About Lakshya Foundation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
