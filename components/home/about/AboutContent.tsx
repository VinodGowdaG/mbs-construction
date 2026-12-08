
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const features = [
  "100+ Successfully Completed Projects",
  "Pre-Engineered Building Specialists",
  "Complete Civil Construction Solutions",
  "Premium Roofing & Steel Fabrication",
];

export default function AboutContent() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true }}
      className="w-full max-w-2xl"
    >
      {/* SECTION LABEL */}
      <div className="mb-4 flex items-center gap-3">
        <span className="h-[2px] w-8 bg-[#D62828]" />

        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D62828]">
          Who We Are
        </span>
      </div>

      {/* MAIN HEADING */}
      <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0B4EA2] sm:text-4xl lg:text-[42px]">
        About MBS Construction
      </h2>

      {/* ACCENT LINE */}
      <div className="mt-5 h-1 w-14 rounded-full bg-[#D62828]" />

      {/* COMPANY TAGLINE */}
      <h3 className="mt-6 text-xl font-semibold leading-relaxed text-slate-800 sm:text-2xl">
        Building Stronger Industrial Infrastructure
      </h3>

      {/* COMPANY DESCRIPTION */}
      <div className="mt-5 space-y-4 text-[15px] leading-[1.9] text-slate-600 sm:text-base">

        <p>
          MBS Construction is a trusted construction company
          specializing in{" "}
          <strong className="font-semibold text-[#0B4EA2]">
            Pre-Engineered Buildings (PEB)
          </strong>
          , warehouse construction, civil construction, roofing
          solutions, and steel fabrication.
        </p>

        <p>
          We deliver durable, innovative, and cost-effective
          industrial infrastructure with a strong commitment
          to quality, safety, and on-time project completion
          across Karnataka.
        </p>

      </div>

      {/* COMPANY STRENGTHS */}
      <div className="mt-7 border-t border-slate-200 pt-7">

        <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">

          {features.map((feature, index) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              className="flex items-start gap-3"
            >
              <CheckCircle2
                size={20}
                strokeWidth={1.8}
                className="mt-0.5 shrink-0 text-[#0B4EA2]"
              />

              <span className="text-sm font-medium leading-6 text-slate-700">
                {feature}
              </span>
            </motion.div>
          ))}

        </div>

      </div>

      {/* CALL TO ACTION */}
      <div className="mt-9">
        <Link
          href="/about"
          className="group inline-flex items-center justify-center gap-4 rounded-md bg-[#D62828] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#b71f1f] hover:shadow-lg"
        >
          Know More About Us

          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>

    </motion.div>
  );
}
