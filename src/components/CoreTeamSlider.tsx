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
  return (
    <div className="mx-auto mt-10 grid max-w-2xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {coreTeamMembers.map((member) => (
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
          <div className="p-3.5">
            <h3 className="font-heading text-sm font-bold text-navy-800 dark:text-white">
              {member.name}
            </h3>
            <p className="mt-1 text-xs font-semibold text-orange-500">
              {member.role}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}
