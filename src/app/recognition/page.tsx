import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Government Recognition | Lakshya Foundation",
  description: "Official registration, recognition, and affiliation details of Lakshya Foundation.",
};

export default function RecognitionPage() {
  return (
    <>
      <PageHeader
        title="Government Recognition & Affiliations"
        subtitle="Transparency, compliance, and official registration details."
      />

      <section className="py-16">
        <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200">
            <strong>Notice:</strong> Official registration numbers, government approvals, and affiliation certificates are maintained by Lakshya Foundation Head Office.
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-700 dark:bg-navy-800">
              <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                Registration
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold text-navy-800 dark:text-white">
                Trust / Society / Section 8 Registration
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Registered non-profit educational and skill development foundation operating in compliance with state and central statutory guidelines.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-7 shadow-sm dark:border-slate-700 dark:bg-navy-800">
              <span className="inline-block rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                Affiliations
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold text-navy-800 dark:text-white">
                Skill &amp; Education Affiliations
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Training programs aligned with GSDM / NSDC Sector Skill Council frameworks for industry-recognized vocational certification.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
