
export default function ProjectsHero() {
  return (
    <section className="bg-white pb-8 pt-10 md:pb-12 md:pt-14">
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">

        {/* SECTION LABEL */}
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[#D62828] md:text-sm">
          Our Portfolio
        </p>

        {/* PAGE HEADING */}
        <h1 className="text-4xl font-extrabold tracking-tight text-[#0B4EA2] md:text-5xl lg:text-6xl">
          Our Projects
        </h1>

        {/* DECORATIVE LINE */}
        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#D62828]" />

        {/* DESCRIPTION */}
        <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-slate-600 md:text-base md:leading-8">
          Explore our portfolio of industrial warehouses,
          Pre-Engineered Buildings (PEB), commercial buildings,
          steel structures, civil construction and roofing
          projects across Karnataka.
        </p>

      </div>
    </section>
  );
}
