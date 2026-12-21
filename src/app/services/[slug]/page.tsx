import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { specialInitiatives } from "@/components/ServicesClient";

export function generateStaticParams() {
  return specialInitiatives.map((item) => ({ slug: item.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const initiative = specialInitiatives.find((item) => item.slug === slug);

  if (!initiative) {
    notFound();
  }

  return (
    <>
      <PageHeader title={initiative.title} subtitle={initiative.shortDesc} />

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 transition hover:text-orange-700 dark:text-orange-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Services
          </Link>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-navy-800">
            <div className="aspect-video max-h-[460px] w-full overflow-hidden bg-slate-100 dark:bg-navy-900">
              <img
                src={initiative.image}
                alt={initiative.title}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="p-6 sm:p-10">
              <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                {initiative.badge}
              </span>
              <h2 className="mt-4 font-heading text-2xl font-bold text-navy-800 dark:text-white sm:text-3xl">
                Program Overview &amp; Impact
              </h2>

              <div className="mt-4 space-y-4">
                {initiative.details.map((para, i) => (
                  <p key={i} className="leading-relaxed text-slate-600 dark:text-slate-300">
                    {para}
                  </p>
                ))}
              </div>

              <h3 className="mt-8 font-heading text-lg font-bold text-navy-800 dark:text-white">
                Key Highlights
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {initiative.highlights.map((hl) => (
                  <li
                    key={hl}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-sm text-slate-700 dark:border-slate-700 dark:bg-navy-900/50 dark:text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-slate-200 pt-6 dark:border-slate-700">
                <Link
                  href="/contact"
                  className="inline-block rounded-md bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-orange-600"
                >
                  Partner or Enquire With Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
