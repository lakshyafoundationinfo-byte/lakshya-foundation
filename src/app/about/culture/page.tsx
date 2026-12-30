import { HeartHandshake, Lightbulb, ShieldCheck, Sparkles, Users, Award } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Culture At Lakshya | Lakshya Foundation",
  description:
    "Discover the values, inclusivity, campus celebrations, and collaborative culture at Lakshya Foundation.",
};

const culturePillars = [
  {
    icon: <HeartHandshake className="h-6 w-6 text-orange-500" />,
    title: "Respect & Equal Opportunity",
    desc: "We welcome every student from villages and cities with care, proper guidance, and equal chances to grow.",
  },
  {
    icon: <Lightbulb className="h-6 w-6 text-orange-500" />,
    title: "Practical Learning",
    desc: "We focus on hands-on lab training, daily practice, and real job skills that help students get placed.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-orange-500" />,
    title: "Teamwork & Honesty",
    desc: "Our 410+ staff members work together with honesty, clear communication, and full dedication.",
  },
  {
    icon: <Sparkles className="h-6 w-6 text-orange-500" />,
    title: "Modern Technology",
    desc: "We bring Advance AI Labs, computer skills, and modern tools into everyday classroom training.",
  },
  {
    icon: <Users className="h-6 w-6 text-orange-500" />,
    title: "Support in Every District",
    desc: "Our local teams across 34 districts help rural youth join government skill programs easily.",
  },
  {
    icon: <Award className="h-6 w-6 text-orange-500" />,
    title: "Complete Student Growth",
    desc: "Along with technical training, we build speaking skills, confidence, discipline, and leadership.",
  },
];

const campusActivities = [
  {
    badge: "Festivals",
    title: "Rangoli & Creative Arts",
    desc: "Traditional Rangoli competitions, art & craft workshops, and hostel decoration drives during Diwali and Navratri.",
    image: "/assets/courses/handicrafts.jpg",
  },
  {
    badge: "Patriotism",
    title: "National Festivals",
    desc: "Patriotic celebrations on Independence Day (15th Aug) & Republic Day (26th Jan) with flag hoisting and speeches.",
    image: "/assets/showcase/gujarat-network.jpg",
  },
  {
    badge: "Wellness",
    title: "Yoga, Sports & Wellness",
    desc: "International Yoga Day sessions, morning fitness, indoor/outdoor games, and team-building tournaments.",
    image: "/assets/courses/sports-fitness.jpg",
  },
  {
    badge: "Expression",
    title: "Cultural & Talent Events",
    desc: "Folk dance, music, skit competitions, and farewell ceremonies that boost student confidence and stage presence.",
    image: "/assets/services/women-empowerment.jpg",
  },
];

export default function CulturePage() {
  return (
    <>
      <PageHeader
        title="Culture At Lakshya"
        subtitle="A friendly, supportive, and professional environment where teachers, staff, and students grow together."
      />

      <ScrollReveal>
        <section className="py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                Our Core Values
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 dark:text-white">
                What Defines Our Work Culture
              </h2>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {culturePillars.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-orange-400 hover:shadow-md dark:border-slate-700 dark:bg-navy-800"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 dark:bg-orange-500/15">
                    {item.icon}
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-navy-800 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                Campus Life &amp; Engagement
              </span>
              <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 dark:text-white">
                Residential Cultural Celebrations &amp; Activities
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                At our residential training centers, we celebrate cultural festivals and organize creative activities year-round to build teamwork, leadership, and a warm campus community.
              </p>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {campusActivities.map((act) => (
                <div
                  key={act.title}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-navy-800"
                >
                  <div className="h-48 w-full overflow-hidden bg-slate-100 dark:bg-navy-900">
                    <img
                      src={act.image}
                      alt={act.title}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                      {act.badge}
                    </span>
                    <h3 className="mt-3 font-heading text-xl font-bold text-navy-800 dark:text-white">
                      {act.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {act.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>
    </>
  );
}
