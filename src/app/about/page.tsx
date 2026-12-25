import { Award, Building2, Landmark, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ScrollReveal from "@/components/ScrollReveal";
import CoreTeamSlider from "@/components/CoreTeamSlider";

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
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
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

      <ScrollReveal>
        <section className="py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                Leadership
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 dark:text-white">
                Management Team
              </h2>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  name: "Mrs. Geetaba Chauhan",
                  role: "Principal Advisor",
                  image: "/assets/team/geetaba-chauhan.jpg",
                },
                {
                  name: "Mrs. Dipti Parmar",
                  role: "Principal Advisor",
                  image: "/assets/team/principal-advisor.jpg",
                },
                {
                  name: "Ms. Pruthvi Patel (Lawyer)",
                  role: "Advisor of International Affairs",
                  image: "/assets/team/pruthvi-patel.jpg",
                },
                {
                  name: "Mr. Jayesh Patel",
                  role: "President",
                  image: "/assets/team/jayesh-patel.jpg",
                },
                {
                  name: "Mr. Kishan Panchal",
                  role: "Secretary",
                  image: "/assets/team/kishan-panchar.jpg",
                },
                {
                  name: "Mr. Chetan Yadav",
                  role: "Chief Operating Officer",
                  image: "/assets/team/chetan-yadav.jpg",
                },
              ].map((member) => (
                <article
                  key={member.name}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-navy-800"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-white dark:bg-navy-900">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-lg font-bold text-navy-800 dark:text-white">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-orange-500">
                      {member.role}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="py-16">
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

          {/* Core Team Section */}
          <div className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                ACTION TEAM
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 dark:text-white">
                Core Team
              </h2>
            </div>

            <CoreTeamSlider />
          </div>
        </section>
      </ScrollReveal>
    </>
  );
}
