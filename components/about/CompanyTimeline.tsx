
"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Warehouse,
  Factory,
  Award,
  Hammer,
  MapPinned,
} from "lucide-react";

const timeline = [
  {
    year: "1998",
    title: "MBS GROUPS History",
    description:
      "MBS Groups has been a trusted name in the steel industry since 1998. Founded by Mr. Byre Gowda with his passion for precision steel solutions has steadily evolved into a benchmark for quality and reliability in civil construction.",
    icon: Building2,
  },
  {
    year: "2010",
    title: "MBS Constructions Founded",
    description:
      "In 2010, Mr. Manjunath H.B., the son of Mr. Byre Gowda, joined the business, bringing a new wave of energy and strategic vision.",
    icon: Warehouse,
  },
  {
    year: "2015",
    title: "PEB & Roofing Division Expansion",
    description:
      "MBS Roofing has become a leading name in customized PEB solutions, completing over 10 lakh sq. ft. of godown space — including 4 lakh sq. ft. of self-owned infrastructure.",
    icon: Factory,
  },
  {
    year: "2021",
    title: "100+ Projects Completed",
    description:
      "Reached the milestone of delivering over 100+ successful industrial and commercial construction projects.",
    icon: Award,
  },
  {
    year: "2023",
    title: "Turnkey Project Solutions",
    description:
      "Introduced complete turnkey construction services from design to project handover.",
    icon: Hammer,
  },
  {
    year: "2026",
    title: "Growing Across Karnataka",
    description:
      "Continuing to deliver innovative construction solutions for industries throughout Karnataka.",
    icon: MapPinned,
  },
];

export default function CompanyTimeline() {
  return (
    <section
      id="company-timeline"
      className="overflow-hidden bg-white py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-3xl text-center md:mb-16 lg:mb-20"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#0B4EA2] sm:text-sm">
            Our Journey
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-[#D62828] sm:text-4xl lg:text-5xl">
            Company Timeline
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base lg:text-lg lg:leading-8">
            Every milestone reflects our dedication to engineering excellence,
            innovation, and delivering successful construction projects.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative w-full">

          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-[2px] -translate-x-1/2 bg-[#0B4EA2]/20 sm:left-6 lg:left-1/2 lg:w-1"
          />

          {/* Timeline Items */}
          <div className="space-y-8 sm:space-y-10 lg:space-y-16">

            {timeline.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`relative flex w-full min-w-0 pl-14 sm:pl-20 lg:pl-0 ${
                    isLeft
                      ? "lg:justify-start"
                      : "lg:justify-end"
                  }`}
                >

                  {/* Timeline Icon */}
                  <div
                    className="
                      absolute left-5 top-5 z-20
                      flex h-10 w-10 -translate-x-1/2
                      items-center justify-center
                      rounded-full bg-[#D62828]
                      text-white shadow-lg
                      sm:left-6 sm:h-12 sm:w-12
                      lg:left-1/2 lg:top-6
                      lg:h-14 lg:w-14
                    "
                  >
                    <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>

                  {/* Timeline Card */}
                  <div
                    className="
                      w-full min-w-0
                      rounded-2xl border border-slate-200
                      bg-white p-4 shadow-md
                      transition-shadow duration-300
                      hover:shadow-xl
                      sm:p-6
                      lg:w-[44%] lg:rounded-3xl lg:p-8
                    "
                  >

                    {/* Year */}
                    <span className="inline-flex rounded-full bg-[#0B4EA2]/10 px-4 py-2 text-xs font-bold text-[#0B4EA2] sm:text-sm">
                      {item.year}
                    </span>

                    {/* Title */}
                    <h3 className="mt-4 break-words text-lg font-bold leading-snug text-[#D62828] sm:text-xl lg:mt-6 lg:text-2xl">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-3 break-words text-sm leading-7 text-slate-600 sm:text-base lg:mt-4 lg:leading-8">
                      {item.description}
                    </p>

                  </div>
                </motion.div>
              );
            })}

          </div>
        </div>
      </div>
    </section>
  );
}
