import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { partnersData } from "@/data/partnersData";

export const metadata = {
  title: "Our Partners | Lakshya Foundation",
  description:
    "Explore Lakshya Foundation's strategic, technology, and implementation partnerships.",
};

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        title="Explore Our Partnerships"
        subtitle="Collaborating with leading organizations to deliver AI education, skill development, and sustainable livelihoods."
      />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {partnersData.map((partner) => (
              <article
                key={partner.slug}
                className="flex flex-col rounded-2xl bg-[#2A2D34] p-7 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
              >
                <div
                  className={`flex h-36 w-full items-center justify-center rounded-xl p-2 shadow-md ${
                    partner.logoDarkBg ? "bg-[#1B365D]" : "bg-white"
                  }`}
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-full max-h-32 w-auto max-w-full object-contain"
                  />
                </div>

                <h2 className="mt-6 font-heading text-xl font-bold uppercase tracking-wide text-white">
                  {partner.name}
                </h2>
                <p className="mt-1 text-xs font-semibold text-orange-400">
                  {partner.type}
                </p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-300">
                  {partner.shortDesc}
                </p>

                <div className="mt-6">
                  <Link
                    href={`/partners/${partner.slug}`}
                    className="inline-block border-b border-slate-500 pb-1 text-xs font-bold uppercase tracking-wider text-white transition hover:border-orange-400 hover:text-orange-400"
                  >
                    Read More
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
