interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 py-14 text-white sm:py-16">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-slate-200 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
