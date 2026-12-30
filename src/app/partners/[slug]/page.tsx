import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Cpu, Layers, TrendingUp } from "lucide-react";
import { partnersData } from "@/data/partnersData";

export function generateStaticParams() {
  return partnersData.map((p) => ({ slug: p.slug }));
}

const partnerStatsMap: Record<string, { value: string; label: string }[]> = {
  convegenius: [
    { value: "250+", label: "AI Tools & Bots" },
    { value: "150M+", label: "Learners Impacted" },
    { value: "5,300+", label: "PAL Labs" },
  ],
  "investire-ventures": [
    { value: "50+", label: "IT & Portal Solutions" },
    { value: "100%", label: "Enterprise Ready" },
    { value: "20+", label: "Skill Sectors" },
  ],
  "vani-futura": [
    { value: "100+", label: "Trade & Supply Networks" },
    { value: "10+", label: "Active States" },
    { value: "1,000+", label: "Youth Skilled" },
  ],
  "savy-food-organic": [
    { value: "50+", label: "Agro-Commodities" },
    { value: "100%", label: "Quality Graded" },
    { value: "APMC", label: "Registered Trade" },
  ],
  "save-greentech": [
    { value: "4+", label: "EV Product Lines" },
    { value: "100%", label: "In-House EV Design" },
    { value: "Zero", label: "Carbon Emission" },
  ],
  "savy-infra-logistics": [
    { value: "100+", label: "Infrastructure Projects" },
    { value: "4+", label: "Active States" },
    { value: "50+", label: "EV Fleet Trucks" },
  ],
  "earthen-roots": [
    { value: "5,000+", label: "Field Trainings" },
    { value: "100+", label: "UAV & Safety Drills" },
    { value: "24/7", label: "SEOC Support" },
  ],
  "rp-digital-labs": [
    { value: "100+", label: "Web & Digital Projects" },
    { value: "30+", label: "PC IT Labs" },
    { value: "8,000+", label: "Digital Learners" },
  ],
};

export default async function PartnerDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const partner = partnersData.find((p) => p.slug === slug);

  if (!partner) {
    notFound();
  }

  const stats = partnerStatsMap[partner.slug] || [
    { value: "21,000+", label: "Youth Trained" },
    { value: "85%", label: "Placement Rate" },
    { value: "Pan-India", label: "Reach" },
  ];

  const benefitIcons = [
    <Cpu key="0" className="h-6 w-6 text-orange-400" />,
    <Layers key="1" className="h-6 w-6 text-orange-400" />,
    <TrendingUp key="2" className="h-6 w-6 text-orange-400" />,
  ];

  return (
    <div className="text-slate-800 dark:text-slate-100">
      <style>{`
        @keyframes borderPulse {
          0%, 100% { border-color: #f97316; box-shadow: 0 4px 20px rgba(249, 115, 22, 0.2); }
          50% { border-color: #0f172a; box-shadow: 0 4px 20px rgba(15, 23, 42, 0.2); }
        }
        .animate-partner-border {
          animation: borderPulse 3s ease-in-out infinite;
        }
      `}</style>
      {/* Section 1: Hero Banner with Verified Stats */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 text-left">
            <Link
              href="/partners"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy-800 shadow-xs transition hover:border-orange-500 hover:text-orange-600 dark:border-slate-700 dark:bg-navy-800 dark:text-slate-200"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Partners
            </Link>
          </div>

          <div className="mx-auto max-w-6xl text-center">

          <div
            className={`animate-partner-border mx-auto flex h-36 w-80 items-center justify-center rounded-2xl border-2 p-4 ${
              partner.logoDarkBg ? "bg-[#1B365D]" : "bg-white"
            }`}
          >
            <img
              src={partner.logo}
              alt={partner.name}
              className="h-full max-h-28 w-auto max-w-full object-contain"
            />
          </div>

          <h1 className="mt-7 font-heading text-xl font-extrabold uppercase tracking-tight text-navy-900 sm:text-2xl lg:whitespace-nowrap lg:text-3xl dark:text-white">
            <span className="text-[#8B1E24] dark:text-orange-400">LAKSHYA FOUNDATION</span>{" "}
            {partner.heroTitle.replace(/^LAKSHYA FOUNDATION\s*/i, "")}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 dark:text-slate-300">
            {partner.heroSubtitle}
          </p>

          {/* Verified Partner Stats */}
          <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-4">
            {stats.map((st) => (
              <div
                key={st.label}
                className="rounded-xl border border-slate-200 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-navy-800/90"
              >
                <span className="block font-heading text-xl font-extrabold text-orange-500 sm:text-2xl">
                  {st.value}
                </span>
                <span className="mt-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {st.label}
                </span>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* Section 2: Benefits (Clean Professional Cards) */}
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              {partner.benefitsTag}
            </span>
            <h2 className="mt-3 font-heading text-2xl font-extrabold uppercase leading-snug text-navy-900 sm:text-3xl dark:text-white">
              {partner.benefitsHeading}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {partner.benefits.map((b, i) => (
              <div
                key={b.title}
                className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-orange-400 hover:shadow-lg dark:border-slate-700 dark:bg-navy-800"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 dark:bg-orange-500/15">
                    {benefitIcons[i]}
                  </div>
                  <span className="font-heading text-2xl font-extrabold text-orange-500">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-bold uppercase text-navy-900 dark:text-white">
                  {b.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {b.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Ecosystem Highlight Split Banner */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid overflow-hidden rounded-2xl shadow-xl md:grid-cols-2">
            <div className="flex flex-col justify-center bg-gradient-to-br from-orange-500 to-orange-600 p-8 text-white sm:p-12">
              <h2 className="font-heading text-2xl font-extrabold uppercase sm:text-3xl">
                {partner.bannerTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-orange-50 sm:text-base">
                {partner.bannerText}
              </p>
            </div>
            <div className="h-72 w-full bg-slate-100 md:h-auto">
              <img
                src={partner.bannerImage}
                alt={partner.bannerTitle}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 & 5: Joint Impact + Key Focus Areas */}
      <section className="py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-heading text-2xl font-extrabold uppercase text-navy-900 sm:text-3xl dark:text-white">
              {partner.impactHeading}
            </h2>
            <p className="mt-3 text-sm font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              {partner.impactSubheading}
            </p>
            <p className="mt-5 leading-relaxed text-slate-600 dark:text-slate-300">
              {partner.impactPara1}
            </p>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
              {partner.impactPara2}
            </p>

            <blockquote className="mt-7 rounded-r-xl border-l-4 border-orange-500 bg-orange-50/70 p-5 text-base italic text-slate-700 dark:bg-orange-500/10 dark:text-slate-200">
              &ldquo;{partner.impactQuote}&rdquo;
            </blockquote>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {partner.solutions.map((sol, idx) => (
              <div
                key={sol.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-navy-800"
              >
                <span className="inline-block rounded-md bg-orange-100 px-2.5 py-1 text-xs font-bold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                  Focus 0{idx + 1}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-navy-800 dark:text-white">
                  {sol.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {sol.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: About Both Organizations */}
      <section className="border-t border-slate-200 py-16 dark:border-slate-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
            About Us
          </span>
          <h2 className="mt-2 font-heading text-2xl font-extrabold uppercase text-navy-900 sm:text-3xl dark:text-white">
            {partner.aboutHeading}
          </h2>

          <div className="mt-10 space-y-6">
            <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-12 dark:border-slate-700 dark:bg-navy-800">
              <div className="h-64 overflow-hidden bg-slate-100 md:col-span-5 md:h-auto">
                <img
                  src={partner.aboutImage || partner.bannerImage}
                  alt={partner.name}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-7">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                  Partner Organization
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold uppercase text-navy-900 dark:text-white">
                  {partner.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {partner.partnerAbout}
                </p>
              </div>
            </div>

            <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-12 dark:border-slate-700 dark:bg-navy-800">
              <div className="order-2 flex flex-col justify-center p-6 sm:p-8 md:order-1 md:col-span-7">
                <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                  Skill &amp; Impact Partner
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold uppercase text-[#8B1E24] dark:text-orange-400">
                  Lakshya Foundation
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {partner.lakshyaAbout}
                </p>
              </div>
              <div className="order-1 h-64 overflow-hidden bg-slate-100 md:order-2 md:col-span-5 md:h-auto">
                <img
                  src="/assets/services/women-empowerment.jpg"
                  alt="Lakshya Foundation"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
