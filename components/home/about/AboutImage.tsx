
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutImage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="relative mx-auto w-full max-w-xl lg:max-w-none lg:pb-8 lg:pr-6"
    >
      {/* MAIN COMPANY IMAGE */}
      <div className="group relative aspect-square w-full overflow-hidden rounded-xl bg-slate-100 shadow-lg">

        <Image
          src="/images/about/about-main.png"
          alt="MBS Construction industrial infrastructure, warehouse and steel structure projects"
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
        />

      </div>

      {/* EXPERIENCE BADGE */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.6 }}
        viewport={{ once: true }}
        className="absolute left-4 top-4 border-l-4 border-[#D62828] bg-[#0B4EA2] px-5 py-4 text-white shadow-lg sm:left-6 sm:top-6 sm:px-7 sm:py-5"
      >
        <div className="text-3xl font-bold leading-none sm:text-4xl">
          10+
        </div>

        <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.12em] sm:text-xs">
          Years of Experience
        </p>
      </motion.div>

      {/* SECONDARY PROJECT IMAGE */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.7 }}
        viewport={{ once: true }}
        className="absolute bottom-0 right-0 hidden w-[43%] overflow-hidden rounded-lg border-[5px] border-white bg-white shadow-xl lg:block"
      >
        <div className="relative aspect-[4/3]">
          <Image
            src="/images/about/about-overlay.png"
            alt="Completed pre-engineered industrial building by MBS Construction"
            fill
            sizes="260px"
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* CORPORATE ACCENT */}
      <div className="absolute -bottom-3 left-0 h-1 w-20 rounded-full bg-[#D62828] lg:bottom-3" />

    </motion.div>
  );
}
