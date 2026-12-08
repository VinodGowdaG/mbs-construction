
"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { ArrowUpRight, ArrowRight, MapPin } from "lucide-react";

import { featuredProjects } from "@/data/projectData";

import "swiper/css";

export default function ProjectSlider() {
  return (
    <section
      id="featured-projects"
      className="overflow-hidden bg-white py-12 md:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* SECTION HEADING */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-5 md:mb-10">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#0B4EA2] md:text-sm">
              Featured Projects
            </p>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
              Our Latest Projects
            </h2>
          </div>

          {/* VIEW ALL PROJECTS */}
          <Link
            href="/projects"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-medium transition-all duration-300 hover:border-[#0B4EA2] hover:bg-[#0B4EA2] hover:text-white md:px-6 md:text-base"
          >
            View All
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

        </div>

        {/* AUTOMATIC PROJECT SLIDER */}
        <Swiper
          modules={[Autoplay]}
          loop={featuredProjects.length > 4}
          speed={5000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          slidesPerView="auto"
          spaceBetween={16}
          grabCursor
          breakpoints={{
            640: {
              spaceBetween: 20,
            },
            1024: {
              spaceBetween: 24,
            },
          }}
          className="!pb-6 !pt-2 [&_.swiper-wrapper]:!ease-linear"
        >
          {featuredProjects.map((project) => (
            <SwiperSlide
              key={project.id}
              className="!h-auto !w-[260px] sm:!w-[300px] lg:!w-[320px]"
            >
              <Link
                href={`/projects#${project.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
              >

                {/* PROJECT IMAGE */}
                <div className="relative aspect-[4/3] w-full overflow-hidden">

                  <Image
                    src={project.image}
                    alt={`${project.title} - ${project.location}`}
                    fill
                    sizes="(max-width: 639px) 260px, (max-width: 1023px) 300px, 320px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* HOVER ICON */}
                  <ArrowUpRight
                    className="absolute right-4 top-4 h-9 w-9 rounded-full bg-white p-2 text-[#0B4EA2] opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100"
                  />

                </div>

                {/* PROJECT INFORMATION */}
                <div className="flex flex-1 flex-col p-5 md:p-6">

                  <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-[#D62828] md:text-xl">
                    {project.title}
                  </h3>

                  <div className="mt-3 flex items-center gap-2 text-sm text-slate-600 md:text-base">
                    <MapPin
                      size={17}
                      className="shrink-0 text-[#0B4EA2]"
                    />

                    <span>{project.location}</span>
                  </div>

                </div>

              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}
