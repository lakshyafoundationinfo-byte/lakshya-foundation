const managementMembers = [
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
];

export default function ManagementTeamSlider() {
  return (
    <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {managementMembers.map((member) => (
        <article
          key={member.name}
          className="group overflow-hidden rounded-xl border border-slate-200 bg-white text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-navy-800"
        >
          <div className="aspect-[3/4] w-full overflow-hidden bg-white dark:bg-navy-900">
            <img
              src={member.image}
              alt={member.name}
              className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-4">
            <h3 className="font-heading text-base font-bold text-navy-800 sm:text-lg dark:text-white">
              {member.name}
            </h3>
            <p className="mt-1 text-xs font-semibold text-orange-500 sm:text-sm">
              {member.role}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
