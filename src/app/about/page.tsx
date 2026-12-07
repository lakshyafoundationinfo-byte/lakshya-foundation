import PageHeader from "@/components/PageHeader";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "About Us | Lakshya Foundation",
  description:
    "Learn about Lakshya Foundation, our vision, mission, and commitment to skill development and education.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Lakshya Foundation"
        subtitle="Empowering individuals with practical skills, confidence, and career opportunities."
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              Who We Are
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 dark:text-white">
              Our Foundation Overview
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
              Lakshya Foundation is dedicated to bridging the gap between education and employment through structured vocational training, industry-aligned skill development, and career mentoring.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
              We collaborate with communities, experienced trainers, and institutions to deliver accessible, hands-on learning across districts and talukas in Gujarat.
            </p>
            <div className="mt-6 rounded-xl border border-orange-200 bg-orange-50/80 p-4 dark:border-orange-500/30 dark:bg-orange-500/10">
              <p className="text-sm font-semibold text-navy-800 dark:text-white">
                21,000+ Students Placed &amp; Growing Rapidly
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Till date, Lakshya Foundation has successfully trained and placed over <strong>21,000+ students</strong> across leading industries, and we are continuously expanding our skill development footprint to reach even more youth.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-700 dark:bg-navy-800">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
              alt="Lakshya Foundation Training Campus"
              className="h-72 w-full object-cover"
            />
          </div>
        </div>
      </section>

      <ScrollReveal>
        <section className="bg-slate-50 py-16 dark:bg-navy-800/50">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-navy-800">
            <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              Vision
            </span>
            <h3 className="mt-3 font-heading text-2xl font-bold text-navy-800 dark:text-white">
              Our Vision
            </h3>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              To build self-reliant, skilled communities by empowering youth with practical capabilities, professional confidence, and sustainable livelihood opportunities.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-700 dark:bg-navy-800">
            <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              Mission
            </span>
            <h3 className="mt-3 font-heading text-2xl font-bold text-navy-800 dark:text-white">
              Our Mission
            </h3>
            <p className="mt-3 text-slate-600 dark:text-slate-300">
              To provide high-quality, accessible vocational training, modern lab infrastructure, and dedicated career guidance aligned with NSDC and industry standards.
            </p>
          </div>
        </div>
        </section>
      </ScrollReveal>
    </>
  );
}
