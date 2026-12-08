
import AboutImage from "./AboutImage";
import AboutContent from "./AboutContent";

export default function About() {
  return (
    <section
      id="about"
      aria-label="About MBS Construction"
      className="relative overflow-hidden bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="grid items-center gap-10 md:gap-14 lg:grid-cols-2 lg:gap-16 xl:gap-20">

          {/* COMPANY IMAGE SECTION */}
          <div className="relative min-w-0">
            <AboutImage />
          </div>

          {/* COMPANY CONTENT SECTION */}
          <div className="relative min-w-0">
            <AboutContent />
          </div>

        </div>

      </div>
    </section>
  );
}
