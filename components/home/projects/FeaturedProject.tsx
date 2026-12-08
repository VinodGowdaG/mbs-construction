
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Calendar, Ruler, ArrowRight } from "lucide-react";

interface Props {
  title: string;
  location: string;
  area: string;
  year: string;
  status: string;
  image: string;
  category: string;
  slug: string;
}

export default function FeaturedProject({
  title,
  location,
  area,
  year,
  image,
  category,
  slug,
}: Props) {
  const projectHref = `/projects#${slug}`;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={title}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="relative mb-10 overflow-hidden rounded-2xl md:rounded-[32px]"
      >
        <div className="relative h-[450px] sm:h-[500px] lg:h-[600px]">

          {/* PROJECT IMAGE */}
          <Image
            src={image}
            alt={`${title} - ${location}`}
            fill
            sizes="(max-width: 768px) 100vw, 1280px"
            className="object-cover"
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/10" />

          {/* CATEGORY */}
          <div className="absolute left-6 top-6 md:left-12 md:top-12">
            <span className="rounded-full bg-[#D62828] px-4 py-2 text-xs font-semibold text-white md:px-5 md:text-sm">
              {category}
            </span>
          </div>

          {/* PROJECT CONTENT */}
          <div className="absolute inset-x-6 bottom-8 max-w-xl text-white md:bottom-14 md:left-12">

            <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
              {title}
            </h2>

            <div className="mt-6 space-y-3 text-sm md:mt-8 md:text-base">

              <div className="flex items-center gap-3">
                <MapPin size={20} />
                {location}
              </div>

              <div className="flex items-center gap-3">
                <Ruler size={20} />
                {area}
              </div>

              <div className="flex items-center gap-3">
                <Calendar size={20} />
                Completed {year}
              </div>

            </div>

            <Link
              href={projectHref}
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#D62828] px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 md:mt-10 md:px-8 md:py-4 md:text-base"
            >
              View Project
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
