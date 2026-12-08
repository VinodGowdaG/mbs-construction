
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

import { aboutData } from "@/data/aboutData";

export default function AboutHero() {
  const { hero } = aboutData;

  return (
    <section className="relative overflow-hidden bg-white">

      {/* HERO SECTION */}
      <div
        className="
          relative isolate flex w-full items-center
          min-h-[460px]
          sm:min-h-[500px]
          lg:min-h-[540px]
        "
      >

        {/* BACKGROUND IMAGE */}
        <Image
          src={hero.image}
          alt={hero.title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* BACKGROUND OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#082D60]/95 via-[#0B4EA2]/75 to-black/40" />

        {/* DECORATIVE GLOW */}
        <div className="pointer-events-none absolute left-0 top-0 h-64 w-64 rounded-full bg-[#D62828]/10 blur-[120px]" />

        {/* HERO CONTENT */}
        <div
          className="
            relative z-10 mx-auto w-full max-w-7xl
            px-6 py-14
            sm:px-8 sm:py-16
            lg:px-12 lg:py-20
          "
        >
          <div className="max-w-4xl">

            {/* SECTION LABEL */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <span className="h-[2px] w-8 shrink-0 bg-red-500" />

              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white sm:text-sm">
                About MBS Construction
              </span>
            </motion.div>

            {/* MAIN HEADING */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="
                mt-5 max-w-4xl
                text-3xl font-bold
                leading-[1.15] tracking-tight text-white
                sm:text-4xl
                md:text-5xl
                lg:text-[clamp(3rem,4vw,3.75rem)]
              "
            >
              {hero.title}
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="
                mt-5 max-w-3xl
                text-sm leading-7 text-white/90
                sm:text-base
                lg:mt-6 lg:text-lg lg:leading-8
              "
            >
              {hero.subtitle}
            </motion.p>

            {/* ACTION BUTTONS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="
                mt-8 flex flex-col gap-3
                sm:flex-row sm:flex-wrap sm:gap-4
              "
            >

              {/* VIEW PROJECTS */}
              <Link
                href="/projects"
                className="
                  group inline-flex min-h-12
                  items-center justify-center gap-3
                  rounded-full bg-[#D62828]
                  px-7 py-3.5
                  text-sm font-semibold text-white
                  transition-all duration-300
                  hover:bg-red-700
                "
              >
                View Projects

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              {/* CONTACT US */}
              <Link
                href="/contact"
                className="
                  inline-flex min-h-12
                  items-center justify-center gap-3
                  rounded-full border border-white/40
                  bg-white/10 px-7 py-3.5
                  text-sm font-semibold text-white
                  backdrop-blur-md
                  transition-all duration-300
                  hover:bg-white hover:text-[#0B4EA2]
                "
              >
                <Phone size={17} />

                Contact Us
              </Link>

            </motion.div>

          </div>
        </div>
      </div>

      {/* COMPANY STATISTICS */}
      <div className="relative bg-slate-50 py-8 md:py-10">

        <div
          className="
            mx-auto grid max-w-7xl
            grid-cols-2 gap-3 px-5
            sm:gap-5 sm:px-6
            lg:grid-cols-4 lg:px-8
          "
        >

          {aboutData.stats.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              className="
                flex flex-col items-center justify-center
                rounded-2xl border border-slate-200
                bg-white px-3 py-6 text-center
                shadow-sm transition-all duration-300
                hover:border-[#0B4EA2]/30 hover:shadow-md
                sm:p-7
              "
            >

              <h3 className="text-3xl font-bold text-[#D62828] md:text-4xl">
                {item.value}
              </h3>

              <p className="mt-2 text-xs font-medium leading-5 text-[#0B4EA2] sm:text-sm md:text-base">
                {item.label}
              </p>

            </motion.div>
          ))}

        </div>
      </div>

    </section>
  );
}
