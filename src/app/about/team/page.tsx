import PageHeader from "@/components/PageHeader";
import ScrollReveal from "@/components/ScrollReveal";
import ManagementTeamSlider from "@/components/ManagementTeamSlider";
import CoreTeamSlider from "@/components/CoreTeamSlider";

export const metadata = {
  title: "Our Team | Lakshya Foundation",
  description:
    "Meet the Management Team and Core Team driving Lakshya Foundation's mission.",
};

export default function OurTeamPage() {
  return (
    <>
      <PageHeader
        title="Our Team"
        subtitle="Meet the dedicated leaders and professionals powering Lakshya Foundation."
      />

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

            <ManagementTeamSlider />
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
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
