import SkillBannerSlider from "@/components/SkillBannerSlider";

export const metadata = {
  title: "News & Blogs | Lakshya Foundation",
  description: "Latest stories, impact highlights, and skill development initiatives from Lakshya Foundation.",
};

const blogHighlights = [
  {
    tag: "Placement Milestone",
    title: "14,600+ Youth & Women Placed Across 40+ Leading Companies",
    summary:
      "Achieving an 85% placement rate—surpassing national benchmarks—our certified trainees are building rewarding careers at TATA, Maruti Suzuki, Reliance, McDonald's, Croma, and Pantaloons with 12-month retention mentoring.",
    highlight: "85% Placement Achievement",
  },
  {
    tag: "AI & Digital Skilling",
    title: "Transforming Classrooms With Advance AI Labs & Smart Skilling",
    summary:
      "Through strategic technology associations, we bring conversational AI tutors, adaptive digital labs, and industry-aligned IT & coding modules directly to schools, colleges, and unemployed youth across India.",
    highlight: "Future-Ready Tech Ecosystem",
  },
  {
    tag: "Women Empowerment",
    title: "Building Self-Reliant Women Leaders Through Practical Trades",
    summary:
      "From fashion & tailoring, beauty & wellness, and digital literacy to self-defense training, our women-centric programs equip learners with both technical confidence and sustainable livelihood pathways.",
    highlight: "Skill • Confidence • Independence",
  },
  {
    tag: "Pan-India Outreach",
    title: "175+ Active Skill Centers Driving NSDC-Aligned Excellence",
    summary:
      "Backed by a 410+ dedicated team of trainers and placement officers, Lakshya Foundation executes PMKVY, DDU-GKY, and CSR-supported skilling projects with complete transparency and real-time impact tracking.",
    highlight: "25,000+ Candidates Mobilized",
  },
];

export default function NewsPage() {
  return (
    <>
      <SkillBannerSlider />

      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
              Stories &amp; Impact
            </span>
            <h2 className="mt-2 font-heading text-2xl font-bold text-navy-800 sm:text-3xl dark:text-white">
              Empowering India&apos;s Workforce, One Skill at a Time
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {blogHighlights.map((item) => (
              <article
                key={item.title}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-700 dark:bg-navy-800"
              >
                <span className="w-fit rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                  {item.tag}
                </span>
                <h3 className="mt-3 font-heading text-xl font-bold text-navy-800 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>
                <div className="mt-4 border-t border-slate-100 pt-3 text-xs font-semibold text-orange-600 dark:border-slate-700 dark:text-orange-400">
                  {item.highlight}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
