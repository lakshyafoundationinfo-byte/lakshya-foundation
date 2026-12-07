import PageHeader from "@/components/PageHeader";
import { servicesList } from "@/data/siteData";

export const metadata = {
  title: "Our Services | Lakshya Foundation",
  description:
    "Skill development services, vocational training, career counseling, and placement support by Lakshya Foundation.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Skill Development Services"
        subtitle="Comprehensive training and career support programs designed for youth empowerment."
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-3">
          {servicesList.map((service) => (
            <article
              key={service.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-navy-800"
            >
              <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                {service.badge}
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold text-navy-800 dark:text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
