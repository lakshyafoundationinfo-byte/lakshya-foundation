import PageHeader from "@/components/PageHeader";
import { announcements } from "@/data/siteData";

export const metadata = {
  title: "News & Updates | Lakshya Foundation",
  description: "Latest announcements, admission notices, and updates from Lakshya Foundation.",
};

export default function NewsPage() {
  return (
    <>
      <PageHeader
        title="News & Updates"
        subtitle="Stay informed about upcoming batches, events, and official announcements."
      />

      <section className="py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2">
          {announcements.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-navy-800"
            >
              <span className="w-fit rounded-full bg-orange-100 px-3 py-0.5 text-xs font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
                {item.category}
              </span>
              <h3 className="mt-3 font-heading text-xl font-bold text-navy-800 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.content}
              </p>
              <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                Published: {item.publishedDate}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
