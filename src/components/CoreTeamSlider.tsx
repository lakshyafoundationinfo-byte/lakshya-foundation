"use client";

import { useEffect, useState } from "react";

const coreTeamMembers = [
  {
    name: "Mrs. Heena Prajapati",
    role: "Counselling Head",
    image: "/assets/team/heena-prajapati.jpg",
  },
  {
    name: "Miss. Suman Maisuriya",
    role: "Head of Accounts",
    image: "/assets/team/suman-maisuriya.jpg",
  },
  {
    name: "Miss. Hitakshi Bhalala",
    role: "IT & Web Lead",
    image: "/assets/team/hitakshi-bhalala.jpg",
  },
  {
    name: "Miss. Vidhi Chauhan",
    role: "Digital Portal Manager",
    image: "/assets/team/vidhi-chauhan.jpg",
  },
  {
    name: "Miss. Tanvi Thakor",
    role: "Digital Portal Manager",
    image: "/assets/team/tanvi-thakor.jpg",
  },
];

export default function CoreTeamSlider() {
  const [index, setIndex] = useState(0);
  const [stepPercent, setStepPercent] = useState(25);

  useEffect(() => {
    const updateStep = () => {
      if (window.innerWidth < 640) {
        setStepPercent(100);
      } else if (window.innerWidth < 1024) {
        setStepPercent(50);
      } else {
        setStepPercent(25);
      }
    };
    updateStep();
    window.addEventListener("resize", updateStep);
    return () => window.removeEventListener("resize", updateStep);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % coreTeamMembers.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const slides = [...coreTeamMembers, ...coreTeamMembers];

  return (
    <div className="mx-auto mt-10 max-w-6xl overflow-hidden">
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * stepPercent}%)` }}
      >
        {slides.map((member, idx) => (
          <div
            key={`${member.name}-${idx}`}
            className="w-full shrink-0 px-3 sm:w-1/2 lg:w-1/4"
          >
            <article className="group overflow-hidden rounded-xl border border-slate-200 bg-white text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-navy-800">
              <div className="aspect-[4/5] w-full overflow-hidden bg-white dark:bg-navy-900">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="font-heading text-base font-bold text-navy-800 dark:text-white">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-orange-500">
                  {member.role}
                </p>
              </div>
            </article>
          </div>
        ))}
      </div>

      {/* Dot Indicators */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {coreTeamMembers.map((m, i) => (
          <button
            key={m.name}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show ${m.name}`}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-orange-500" : "w-2 bg-slate-300 dark:bg-slate-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
