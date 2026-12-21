import Link from "next/link";
import {
  Shield,
  Flower2,
  Users,
  Store,
  Laptop,
  Scissors,
  Headset,
  Briefcase,
  ArrowRight,
} from "lucide-react";

export interface Initiative {
  slug: string;
  badge: string;
  title: string;
  shortDesc: string;
  image: string;
  highlights: string[];
  details: string[];
}

export const specialInitiatives: Initiative[] = [
  {
    slug: "beauty-wellness-kits",
    badge: "Livelihood Support",
    title: "Beauty & Wellness Kits",
    shortDesc:
      "Equipping trained women with professional beauty & wellness starter kits so they can launch independent salons and earn with dignity.",
    image: "/assets/services/beauty-wellness-kits.jpg",
    details: [
      "Lakshya Foundation provides complete Beauty & Wellness starter kits to women graduates upon completing their NSDC-aligned cosmetology and beauty therapy training.",
      "Each kit includes essential skincare, haircare, and makeup tools so women can immediately start their own home-based or local parlours without financial hurdles, supported by our post-training entrepreneurship mentoring.",
    ],
    highlights: [
      "Complete professional cosmetology & makeup starter toolkit",
      "Post-training entrepreneurship & salon setup mentoring",
      "Empowered hundreds of women towards financial independence",
      "Aligned with Beauty & Wellness Sector Skill Council (B&WSSC)",
    ],
  },
  {
    slug: "self-defense",
    badge: "Women Safety",
    title: "Self-Defense Training",
    shortDesc:
      "Practical self-defense workshops for school and college girls across Gujarat to build confidence, awareness, and personal safety.",
    image: "/assets/services/self-defense.jpg",
    details: [
      "Lakshya Foundation has trained thousands of school and college girls across Ahmedabad, Gir Somnath, and neighboring districts in practical self-defense techniques.",
      "Conducted by certified trainers, these sessions focus on situational awareness, physical defense reflexes, mental confidence, and legal rights orientation to empower young women in daily life.",
    ],
    highlights: [
      "Trained thousands of school & college girls across Gujarat",
      "Hands-on personal safety & situational awareness drills",
      "Confidence building & legal rights orientation",
      "School & college campus outreach workshops",
    ],
  },
  {
    slug: "women-empowerment",
    badge: "Community Impact",
    title: "Women Empowerment",
    shortDesc:
      "Leadership workshops, digital literacy, legal rights awareness, and artisan exhibitions connecting rural women entrepreneurs to markets.",
    image: "/assets/services/women-empowerment.jpg",
    details: [
      "From Swavlambika digital literacy drives (3,000+ women) to continuous Women Artisan Exhibitions in Junagadh, Rajkot, and Ahmedabad, Lakshya Foundation creates sustainable income pathways for women.",
      "We support self-help groups (SHGs), micro-enterprises, financial literacy, and direct market-linkage exhibitions so rural women artisans can sell directly to urban buyers.",
    ],
    highlights: [
      "3,000+ women trained in digital literacy under Swavlambika",
      "500+ women-led enterprises & direct market-linkage exhibitions",
      "Leadership, micro-finance & legal rights workshops",
      "Active SHG & rural entrepreneurship network across Gujarat",
    ],
  },
  {
    slug: "women-entrepreneurship",
    badge: "Self-Reliance",
    title: "Women Entrepreneurship",
    shortDesc:
      "Incubation, micro-finance linkages, and mentorship helping women start tailoring, handicrafts, and local micro-enterprises.",
    image: "/assets/services/women-entrepreneurship.jpg",
    details: [
      "Lakshya Foundation empowers aspiring women entrepreneurs across Gujarat with business incubation, micro-finance access, and one-on-one mentorship.",
      "From tailoring units and natural beauty products to traditional handicrafts, we help women turn their vocational skills into sustainable, income-generating enterprises.",
    ],
    highlights: [
      "500+ women-led micro-enterprises supported",
      "Business planning, pricing & financial literacy mentoring",
      "Micro-finance & SHG credit linkage assistance",
      "Direct market access through regional exhibitions",
    ],
  },
  {
    slug: "digital-literacy",
    badge: "Digital India",
    title: "Digital Literacy",
    shortDesc:
      "Foundational computer skills, CCC certification, Tally with GST, and online safety training for youth and women.",
    image: "/assets/services/digital-literacy.jpg",
    details: [
      "Under PMG-DISHA and Swavlambika initiatives, Lakshya Foundation has bridged the digital divide for over 8,000+ students and women across Gujarat.",
      "Our modern IT labs provide hands-on training in basic computer operations, MS Office, internet banking, online government services, and Tally Prime with GST.",
    ],
    highlights: [
      "5,000+ Govt. school students trained under PMG-DISHA",
      "3,000+ women trained under Swavlambika Digital India",
      "CCC, Tally with GST & Basic Computer certifications",
      "Practical hands-on learning in 30-PC IT labs",
    ],
  },
  {
    slug: "vocational-skill-training",
    badge: "Training",
    title: "Vocational Skill Training",
    shortDesc:
      "Hands-on, industry-aligned practical training across IT, Healthcare, Apparel, Electronics, Retail, and other key sectors.",
    image: "/assets/services/vocational-training.jpg",
    details: [
      "Lakshya Foundation delivers structured NSDC-aligned vocational skill training across 20+ high-demand sectors in Gujarat.",
      "Every program combines classroom theory with modern practical labs, soft-skills grooming, and industry-recognized certification.",
    ],
    highlights: [
      "Residential (Long Term) & Non-Residential (Short Term) batches",
      "Modern practical labs & experienced certified trainers",
      "NSDC & Sector Skill Council recognized certification",
      "21,000+ youth & women trained across Gujarat",
    ],
  },
  {
    slug: "career-counseling-mentoring",
    badge: "Guidance",
    title: "Career Counseling & Mentoring",
    shortDesc:
      "One-on-one guidance to help students choose the right career path, build confidence, and prepare for interviews.",
    image: "/assets/services/career-counseling.jpg",
    details: [
      "Our dedicated counseling team assesses each candidate's aptitude, interests, and local job market demand before recommending the right skill course.",
      "Mentoring continues throughout the training and even after placement to ensure long-term career stability and growth.",
    ],
    highlights: [
      "Personalized one-on-one career & aptitude counseling",
      "Resume building & mock interview preparation",
      "Post-placement retention mentoring & support",
      "Guidance for both corporate jobs & self-employment",
    ],
  },
  {
    slug: "placement-self-employment",
    badge: "Employment",
    title: "Placement & Self-Employment Support",
    shortDesc:
      "Job readiness workshops, Rozgar Melas, corporate interview drives, and support for self-employment.",
    image: "/assets/services/placement-support.jpg",
    details: [
      "With an 85% placement achievement rate, Lakshya Foundation connects trained candidates directly with 40+ leading national and multinational employers.",
      "For candidates wishing to start their own micro-enterprises, we provide business mentoring and self-employment linkage support.",
    ],
    highlights: [
      "85% placement achievement (above 78% govt. benchmark)",
      "14,600+ candidates placed across 40+ corporate partners",
      "District-level Rozgar Melas & campus interview drives",
      "Dedicated self-employment & entrepreneurship support",
    ],
  },
];

interface ServiceItem {
  badge: string;
  title: string;
  description: string;
}

export default function ServicesClient({ servicesList }: { servicesList: ServiceItem[] }) {
  const renderInitiativeIcon = (slug: string) => {
    if (slug === "beauty-wellness-kits") return <Flower2 className="h-5 w-5 text-white" />;
    if (slug === "self-defense") return <Shield className="h-5 w-5 text-white" />;
    if (slug === "women-empowerment") return <Users className="h-5 w-5 text-white" />;
    if (slug === "women-entrepreneurship") return <Store className="h-5 w-5 text-white" />;
    if (slug === "digital-literacy") return <Laptop className="h-5 w-5 text-white" />;
    if (slug === "vocational-skill-training") return <Scissors className="h-5 w-5 text-white" />;
    if (slug === "career-counseling-mentoring") return <Headset className="h-5 w-5 text-white" />;
    return <Briefcase className="h-5 w-5 text-white" />;
  };

  const getInitiativeIconBg = (slug: string) => {
    if (slug === "beauty-wellness-kits") return "bg-gradient-to-br from-pink-500 to-rose-500";
    if (slug === "self-defense") return "bg-gradient-to-br from-navy-800 to-blue-700";
    if (slug === "women-empowerment") return "bg-gradient-to-br from-orange-500 to-amber-500";
    if (slug === "women-entrepreneurship") return "bg-gradient-to-br from-emerald-500 to-teal-600";
    if (slug === "digital-literacy") return "bg-gradient-to-br from-sky-500 to-indigo-600";
    if (slug === "vocational-skill-training") return "bg-gradient-to-br from-orange-500 to-red-500";
    if (slug === "career-counseling-mentoring") return "bg-gradient-to-br from-teal-500 to-emerald-600";
    return "bg-gradient-to-br from-navy-800 to-indigo-700";
  };

  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
            Our Programs &amp; Services
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 dark:text-white">
            Skill Development &amp; Empowerment Services
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Explore our community empowerment initiatives and core vocational training services.
          </p>
        </div>

        {/* Merged Grid: Empowerment Initiatives + Core Services */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {specialInitiatives.map((item) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:border-orange-400 hover:shadow-lg dark:border-slate-700 dark:bg-navy-800"
            >
              <div className="h-44 w-full overflow-hidden bg-slate-100 dark:bg-navy-900">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="relative flex flex-1 flex-col p-6 pt-8">
                <div className={`absolute -top-6 left-6 flex h-12 w-12 items-center justify-center rounded-full shadow-lg ring-4 ring-white dark:ring-navy-800 ${getInitiativeIconBg(item.slug)}`}>
                  {renderInitiativeIcon(item.slug)}
                </div>
                <h3 className="font-heading text-xl font-bold text-navy-800 group-hover:text-orange-600 dark:text-white dark:group-hover:text-orange-400">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.shortDesc}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 dark:text-orange-400">
                  Learn More <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
