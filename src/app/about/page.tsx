import { Award, Building2, Landmark, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/PageHeader";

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

      <section id="our-story" className="scroll-mt-24 py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              Who We Are
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 dark:text-white">
              Our Foundation Overview
            </h2>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
              Established in 2017, Lakshya Foundation is dedicated to bridging the gap between education and sustainable employment through NSDC-aligned vocational training, industry-oriented skill development, and career mentoring.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
              From certifying 5,000+ Ahmedabad Municipal Corporation (AMC) Safai Karmacharis and auditing 3,700+ Government Schools under Samagra Shiksha Abhiyan (SSA) to empowering 3,000+ women under Swavlambika Digital India, we deliver measurable grassroots impact across 11+ Gujarat districts and 6+ states.
            </p>
            <div className="mt-6 rounded-xl border border-orange-200 bg-orange-50/80 p-4 dark:border-orange-500/30 dark:bg-orange-500/10">
              <p className="text-sm font-semibold text-navy-800 dark:text-white">
                21,000+ Students Trained &amp; Growing Rapidly
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Established in 2017, Lakshya Foundation is a Registered Charitable Trust (Reg. No. 823) with <strong>12AA, 80G &amp; CSR-1 Approval</strong>. Till date, we have trained over <strong>21,000+ youth &amp; women</strong> and placed <strong>14,600+ candidates (78%+ placement rate)</strong> across 8 Sector Skill Councils in 11+ Gujarat districts and 6 states, backed by a 410+ member workforce.
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-navy-800 dark:text-slate-200">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 shadow-xs dark:bg-navy-800" title="GJ/2014/0082100">
                  <Landmark className="h-3.5 w-3.5 text-orange-500" />
                  NITI Aayog (NGO Darpan)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 shadow-xs dark:bg-navy-800" title="UDYAM-GJ-01-0369241">
                  <Building2 className="h-3.5 w-3.5 text-orange-500" />
                  MSME Udyam Registered
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 shadow-xs dark:bg-navy-800" title="Income Tax 12AA & 80G Certified">
                  <ShieldCheck className="h-3.5 w-3.5 text-orange-500" />
                  12AA &amp; 80G Tax Exempt
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 shadow-xs dark:bg-navy-800" title="MCA CSR-1 Approved">
                  <Award className="h-3.5 w-3.5 text-orange-500" />
                  CSR-1 Approved
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-navy-800">
              <div className="aspect-[4/5] w-full overflow-hidden bg-slate-100 dark:bg-navy-900">
                <img
                  src="/assets/team/yogita-koladiya.jpg"
                  alt="Mrs. Yogita Koladiya - Managing Trustee"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                  Managing Trustee
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-navy-800 dark:text-white">
                  Mrs. Yogita Koladiya
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  With 15+ years of leadership in Central &amp; State skill missions, she has spearheaded STAR (PMKVY) training for 1,500+ candidates, women empowerment, self-defense, and 34-district grassroots execution across Gujarat.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-slate-700 dark:bg-navy-800">
              <div className="aspect-[4/5] w-full overflow-hidden bg-slate-100 dark:bg-navy-900">
                <img
                  src="/assets/team/bharat-koladiya.jpg"
                  alt="Mr. Bharat Koladiya - Founder"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                  Founder
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-navy-800 dark:text-white">
                  Mr. Bharat Koladiya
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Visionary founder of Lakshya Foundation, dedicated to empowering underserved youth and women across Gujarat by bridging the skill gap through industry-aligned vocational training, strong corporate partnerships, and sustainable livelihood opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey & Milestones */}
      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              Our Journey
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 dark:text-white">
              Key Milestones Since 2017
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                year: "2017",
                title: "Foundation & AMC Safai",
                desc: "Established Lakshya Foundation and certified 5,000+ Ahmedabad Municipal Corporation sanitation workers under RPL-PMKVY.",
              },
              {
                year: "2017–2024",
                title: "DDU-GKY & Minority Skilling",
                desc: "Trained 715+ rural youth under DDU-GKY and 1,100+ minority youth under MANAS & Seekho Aur Kamao with 72–75% placements.",
              },
              {
                year: "2023–2024",
                title: "Govt. School Social Audit",
                desc: "Successfully audited 3,700+ Government & Municipal Schools across 14 Gujarat districts under MGLI & Samagra Shiksha Abhiyan.",
              },
              {
                year: "Ongoing",
                title: "Swavlambika & Pan-India",
                desc: "Empowered 3,000+ women under Swavlambika Digital India, trained 21,000+ youth, and placed 14,600+ candidates across 40+ companies.",
              },
            ].map((item) => (
              <div
                key={item.year}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-navy-800"
              >
                <span className="inline-block rounded-md bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-600 dark:bg-orange-500/15 dark:text-orange-300">
                  {item.year}
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-navy-800 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Pan-India Training & Placement Funnel */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: "25,000+", label: "Candidates Mobilized" },
              { value: "21,000+", label: "Youth & Women Trained" },
              { value: "19,000+", label: "Govt. Certified" },
              { value: "14,600+", label: "Candidates Placed (78%+)" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-orange-200 bg-orange-50/70 p-5 text-center dark:border-orange-500/30 dark:bg-orange-500/10"
              >
                <span className="block font-heading text-2xl font-extrabold text-orange-600 dark:text-orange-400">
                  {stat.value}
                </span>
                <span className="mt-1 block text-xs font-semibold text-navy-800 dark:text-slate-200">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-navy-800">
            <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              Corporate Placements
            </span>
            <h3 className="mt-3 font-heading text-xl font-bold text-navy-800 dark:text-white">
              Connecting Skilled Youth With Leading Employers
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              With an <strong>85% placement achievement</strong> (surpassing the 78% government benchmark), Lakshya Foundation has successfully placed <strong>14,600+ trained youth &amp; women</strong> across <strong>40+ leading national &amp; multinational companies</strong>—including McDonald&apos;s, Pantaloons, Reliance Mall, Café Coffee Day, Maruti Suzuki, TATA, Croma, Motherson, Sales India, Yazaki, Maxxis, and Aptiv—alongside dedicated post-placement retention mentoring.
            </p>
          </div>

          {/* Why Partner With Lakshya Foundation */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-700 dark:bg-navy-800">
            <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              For Corporate, CSR &amp; Industry Partners
            </span>
            <h3 className="mt-3 font-heading text-xl font-bold text-navy-800 dark:text-white">
              Why Partner With Lakshya Foundation?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              We provide an end-to-end, transparent, and compliance-ready skilling ecosystem so corporate partners, CSR foundations, and industry employers can scale impact and hire job-ready talent effortlessly.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "NSDC & Govt.-Aligned Execution",
                  desc: "All programs follow NSQF standards with experience across PMKVY, DDU-GKY, and State Skill Missions—ensuring full audit readiness and certified outcomes.",
                },
                {
                  title: "Pan-India Infrastructure & 410+ Team",
                  desc: "175+ active training centers, smart classrooms, and Advance AI Labs backed by dedicated mobilization, faculty, and placement officers.",
                },
                {
                  title: "Custom Job-Role & OJT Training",
                  desc: "We tailor curriculum, soft skills, and On-the-Job Training (OJT) to your exact industry workflows—delivering pre-screened, day-one productive talent.",
                },
                {
                  title: "Transparent Impact & Retention Tracking",
                  desc: "Real-time batch monitoring, biometric attendance, third-party assessment, and 12-month post-placement retention support with detailed CSR reporting.",
                },
              ].map((point) => (
                <div
                  key={point.title}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 dark:border-slate-700 dark:bg-navy-900/50"
                >
                  <h4 className="font-heading text-sm font-bold text-navy-800 dark:text-white">
                    {point.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {point.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
