
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import WhyChooseCard from "./WhyChooseCard";
import CounterCard from "./CounterCard";
import { whyChooseData } from "./whyChooseData";

export default function WhyChoose() {
  return (
    <section
      id="why-choose"
      className="overflow-hidden bg-slate-50 py-14 md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-4xl text-center lg:mb-14"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#D62828]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D62828] sm:text-sm">
              Why Choose MBS
            </span>

            <span className="h-[2px] w-8 bg-[#D62828]" />
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0B4EA2] md:text-4xl">
            Building Trust Through
            <span className="text-[#D62828]">
              {" "}Quality & Excellence
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
            We combine engineering expertise, premium materials,
            and timely execution to deliver industrial projects
            that stand the test of time.
          </p>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10">

          {/* LEFT SIDE - FEATURE CARDS */}
          <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:gap-5">
            {whyChooseData.map((item) => (
              <WhyChooseCard
                key={item.title}
                {...item}
              />
            ))}
          </div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex h-full min-w-0 flex-col gap-4 lg:gap-5"
          >

            {/* CORPORATE TAGLINE */}
            <div className="relative shrink-0 overflow-hidden rounded-2xl bg-[#0B4EA2] p-5 text-white sm:p-6">

              {/* Decorative Circle */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border-[24px] border-white/5" />

              <div className="relative z-10">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 sm:text-xs">
                  Engineering Excellence
                </p>

                <h3 className="text-xl font-bold leading-snug md:text-2xl">
                  Built on Expertise.
                  <span className="block">
                    Driven by Excellence.
                  </span>
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/80">
                  Your trusted partner in industrial construction
                  and infrastructure development.
                </p>
              </div>
            </div>

            {/* CONSTRUCTION TEAM IMAGE */}
            <div className="relative min-h-[240px] flex-1 overflow-hidden rounded-2xl bg-slate-200 sm:min-h-[320px] lg:min-h-[260px]">

              <Image
                src="/images/why-choose/team.png"
                alt="MBS Constructions engineering team at an industrial steel structure construction site"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-center"
              />

            </div>

            {/* COMPANY STATISTICS */}
            <div className="grid shrink-0 grid-cols-2 gap-3 sm:gap-4">

              <CounterCard
                number={10}
                suffix="+"
                label="Years Experience"
              />

              <CounterCard
                number={100}
                suffix="+"
                label="Projects Completed"
              />

              <CounterCard
                number={50}
                suffix="+"
                label="Happy Clients"
              />

              <CounterCard
                number={24}
                suffix="/7"
                label="Customer Support"
              />

            </div>

            {/* OUR COMMITMENT */}
            <div className="shrink-0 rounded-2xl border border-slate-200 bg-white p-5">

              <div className="flex items-center gap-4">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B4EA2]/10 text-[#0B4EA2]">
                  <ShieldCheck size={26} />
                </div>

                <div>
                  <h3 className="text-base font-bold text-[#0B4EA2]">
                    Our Commitment
                  </h3>

                  <p className="mt-1 text-xs leading-6 text-slate-600 sm:text-sm">
                    Quality • Safety • Reliability
                  </p>
                </div>

              </div>

              <div className="mt-4 border-t border-slate-100 pt-4">

                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#D62828] transition hover:text-[#0B4EA2]"
                >
                  Discover More About MBS

                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

              </div>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
