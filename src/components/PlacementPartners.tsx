"use client";

import { useEffect, useState } from "react";

const partnerGroups = [
  [
    "McDonald's",
    "Pantaloons",
    "Reliance Mall",
    "Café Coffee Day",
    "Maruti Suzuki",
    "TATA",
  ],
  [
    "Motherson",
    "Croma",
    "Sales India",
    "Yazaki",
    "Maxxis",
    "Aptiv",
  ],
];

export default function PlacementPartners() {
  const [groupIndex, setGroupIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setGroupIndex((prev) => (prev + 1) % partnerGroups.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt-8 overflow-hidden">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${groupIndex * 100}%)` }}
      >
        {partnerGroups.map((group, gIdx) => (
          <div
            key={gIdx}
            className="grid w-full shrink-0 grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
          >
            {group.map((partner) => (
              <div
                key={partner}
                className="flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-5 text-center font-heading text-sm font-bold text-navy-800 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-500 dark:border-slate-700 dark:bg-navy-800 dark:text-white"
              >
                {partner}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-5 flex justify-center gap-2">
        {partnerGroups.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Partner group ${idx + 1}`}
            onClick={() => setGroupIndex(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === groupIndex ? "w-7 bg-orange-500" : "w-2 bg-slate-300 dark:bg-slate-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
