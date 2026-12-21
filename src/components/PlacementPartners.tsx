"use client";

const partners = [
  "McDonald's", "Pantaloons", "Reliance Mall", "Cafe Coffee Day", "Maruti Suzuki", "TATA",
  "Motherson", "Croma", "Sales India", "Yazaki", "Maxx", "Maxxis",
  "Sheetal Ice Cream", "Silver", "Atul", "TATA Gotion", "Aptiv", "Shiv HR Solutions",
  "KFC", "Amtek", "Barbeque Nation", "Barista Coffee", "H&M", "IHG",
  "Schneider Electric", "Aakriti", "Reliance", "Shoppers Stop", "Motilal Oswal", "Reliance Footprint",
  "V Mart", "Dabur", "Patanjali", "Alchemist", "Vishal Mega Mart", "Easyday",
  "Reliance Fresh", "Big Bazaar", "Reliance Digital", "Gitanjali Group",
];

const row1 = partners.slice(0, 20).map((name, i) => ({ name, src: `/assets/partners/partner-${i + 1}.png` }));
const row2 = partners.slice(20, 40).map((name, i) => ({ name, src: `/assets/partners/partner-${i + 21}.png` }));

export default function PlacementPartners() {
  return (
    <section className="py-16">
      <style>{`
        @keyframes marqueeLeft {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-left {
          animation: marqueeLeft 45s linear infinite;
        }
        .animate-marquee-right {
          animation: marqueeRight 45s linear infinite;
        }
        .marquee-wrapper:hover .animate-marquee-left,
        .marquee-wrapper:hover .animate-marquee-right {
          animation-play-state: paused;
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-600 dark:bg-orange-500/20 dark:text-orange-300">
            Placement Partners &amp; Impact
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-navy-800 dark:text-white">
            Exceeding Placement Targets
          </h2>
          <p className="mt-2 font-heading text-lg font-bold text-orange-500">
            85% Placement Achievement
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            Lakshya Foundation has achieved an impressive{" "}
            <strong className="text-navy-800 dark:text-white">85% student placement rate</strong>,
            exceeding the government-prescribed placement benchmark of{" "}
            <strong className="text-navy-800 dark:text-white">78%</strong>. With a strong focus on
            skill development, industry-oriented training, and career opportunities, we are
            committed to helping students build successful professional futures.
          </p>
        </div>

        {/* Benchmark Comparison Cards */}
        <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-md dark:border-slate-700 dark:bg-navy-800">
            <span className="block font-heading text-3xl font-extrabold text-slate-700 dark:text-slate-200">
              78%
            </span>
            <span className="mt-1 block text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Government Placement Benchmark
            </span>
          </div>
          <div className="rounded-xl border-2 border-orange-500 bg-orange-50/70 p-5 text-center shadow-md dark:bg-orange-500/10">
            <span className="block font-heading text-3xl font-extrabold text-orange-600 dark:text-orange-400">
              85%
            </span>
            <span className="mt-1 block text-xs font-semibold uppercase tracking-wide text-navy-800 dark:text-white">
              Lakshya Foundation Placement Achievement
            </span>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-5 text-center shadow-md dark:border-emerald-500/30 dark:bg-emerald-500/10">
            <span className="block font-heading text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
              +7%
            </span>
            <span className="mt-1 block text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-300">
              Above the Government Benchmark!
            </span>
          </div>
        </div>
      </div>

      {/* Auto-scrolling Placement Partner Logos */}
      <div className="marquee-wrapper mt-12 overflow-hidden py-2">
        <h3 className="mb-6 text-center font-heading text-2xl font-bold text-navy-800 dark:text-white">
          Our Placement Partners
        </h3>
        <div className="space-y-5">
        <div className="flex w-max animate-marquee-left gap-5">
          {[...row1, ...row1].map((partner, idx) => (
            <div
              key={`r1-${idx}`}
              className="flex h-20 w-36 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-3.5 shadow-[0_6px_20px_rgba(15,23,42,0.12)] transition hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(15,23,42,0.18)]"
              title={partner.name}
            >
              <img
                src={partner.src}
                alt={partner.name}
                className="max-h-12 max-w-[110px] object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        <div className="flex w-max animate-marquee-right gap-5">
          {[...row2, ...row2].map((partner, idx) => (
            <div
              key={`r2-${idx}`}
              className="flex h-20 w-36 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-3.5 shadow-[0_6px_20px_rgba(15,23,42,0.12)] transition hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(15,23,42,0.18)]"
              title={partner.name}
            >
              <img
                src={partner.src}
                alt={partner.name}
                className="max-h-12 max-w-[110px] object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
