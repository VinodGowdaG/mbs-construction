
"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import {
  MapPin,
  Maximize2,
  X,
  ChevronDown,
  ChevronUp,
  CalendarDays,
  Ruler,
  Clock,
  CheckCircle2,
} from "lucide-react";

import { featuredProjects } from "@/data/projectData";

type Project = (typeof featuredProjects)[number];

interface Props {
  projects: Project[];
}

export default function ProjectsGrid({ projects }: Props) {
  const [expandedProject, setExpandedProject] =
    useState<number | null>(null);

  const [selectedImage, setSelectedImage] =
    useState<string | null>(null);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  return (
    <>
      <section className="bg-white pb-16 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

          <div className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">

            {projects.map((project) => {
              const isExpanded =
                expandedProject === project.id;

              return (
                <article
                  key={project.id}
                  id={project.slug}
                  className="scroll-mt-32 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
                >

                  {/* PROJECT COVER IMAGE */}

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedImage(project.image)
                    }
                    aria-label={`Enlarge ${project.title} image`}
                    className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-slate-100"
                  >
                    <Image
                      src={project.image}
                      alt={`${project.title} - ${project.location}`}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-[#D62828] px-4 py-2 text-xs font-semibold text-white">
                      {project.category}
                    </span>

                    <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md">
                      <Maximize2 size={18} />
                    </span>
                  </button>

                  {/* PROJECT INFORMATION */}

                  <div className="p-5">

                    <div className="mb-3 flex items-center gap-2 text-sm text-slate-500">
                      <MapPin
                        size={16}
                        className="shrink-0 text-[#D62828]"
                      />
                      {project.location}
                    </div>

                    <h2 className="text-xl font-bold text-[#0B4EA2]">
                      {project.title}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {project.description}
                    </p>

                    {/* QUICK SPECIFICATIONS */}

                    <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-200 pt-5">

                      <div>
                        <Ruler
                          size={17}
                          className="mb-2 text-[#D62828]"
                        />

                        <p className="text-xs text-slate-500">
                          Area
                        </p>

                        <p className="mt-1 text-xs font-bold text-slate-800">
                          {project.area}
                        </p>
                      </div>

                      <div>
                        <CalendarDays
                          size={17}
                          className="mb-2 text-[#D62828]"
                        />

                        <p className="text-xs text-slate-500">
                          Year
                        </p>

                        <p className="mt-1 text-xs font-bold text-slate-800">
                          {project.year}
                        </p>
                      </div>

                      <div>
                        <Clock
                          size={17}
                          className="mb-2 text-[#D62828]"
                        />

                        <p className="text-xs text-slate-500">
                          Duration
                        </p>

                        <p className="mt-1 text-xs font-bold text-slate-800">
                          {project.specifications.duration}
                        </p>
                      </div>

                    </div>

                    {/* EXPAND DETAILS BUTTON */}

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`details-${project.id}`}
                      onClick={() =>
                        setExpandedProject(
                          isExpanded ? null : project.id
                        )
                      }
                      className="mt-6 flex w-full items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-[#0B4EA2] transition hover:border-[#0B4EA2] hover:bg-blue-50"
                    >
                      {isExpanded
                        ? "Hide Project Details"
                        : "View Project Details"}

                      {isExpanded ? (
                        <ChevronUp size={18} />
                      ) : (
                        <ChevronDown size={18} />
                      )}
                    </button>

                    {/* EXPANDABLE PROJECT DETAILS */}

                    <div
                      id={`details-${project.id}`}
                      hidden={!isExpanded}
                      className="mt-6 space-y-6 border-t border-slate-200 pt-6"
                    >

                      {/* OVERVIEW */}

                      <div>
                        <h3 className="mb-3 font-bold text-[#0B4EA2]">
                          Project Overview
                        </h3>

                        <p className="text-sm leading-7 text-slate-600">
                          {project.overview}
                        </p>
                      </div>

                      {/* SPECIFICATIONS */}

                      <div>
                        <h3 className="mb-3 font-bold text-[#0B4EA2]">
                          Project Specifications
                        </h3>

                        <div className="divide-y divide-slate-200 rounded-xl bg-slate-50 px-4">

                          {Object.entries(
                            project.specifications
                          ).map(([key, value]) => (
                            <div
                              key={key}
                              className="flex items-start justify-between gap-3 py-3 text-xs"
                            >
                              <span className="capitalize text-slate-500">
                                {key}
                              </span>

                              <span className="text-right font-semibold text-slate-800">
                                {value}
                              </span>
                            </div>
                          ))}

                        </div>
                      </div>

                      {/* PROJECT FEATURES */}

                      <div>
                        <h3 className="mb-3 font-bold text-[#0B4EA2]">
                          Project Features
                        </h3>

                        <div className="space-y-3">

                          {project.features.map((feature) => (
                            <div
                              key={feature}
                              className="flex items-center gap-2 text-sm text-slate-600"
                            >
                              <CheckCircle2
                                size={16}
                                className="shrink-0 text-[#D62828]"
                              />

                              {feature}
                            </div>
                          ))}

                        </div>
                      </div>

                      {/* PROJECT GALLERY */}

                      <div>
                        <h3 className="mb-3 font-bold text-[#0B4EA2]">
                          Project Gallery
                        </h3>

                        <div className="grid grid-cols-2 gap-3">

                          {project.gallery.map((image, index) => (
                            <button
                              key={`${image}-${index}`}
                              type="button"
                              onClick={() =>
                                setSelectedImage(image)
                              }
                              aria-label={`Enlarge ${project.title} photograph ${index + 1}`}
                              className="relative aspect-[4/3] cursor-zoom-in overflow-hidden rounded-xl bg-slate-100"
                            >
                              <Image
                                src={image}
                                alt={`${project.title} - Photograph ${index + 1}`}
                                fill
                                sizes="(max-width: 767px) 45vw, 20vw"
                                className="object-cover transition duration-500 hover:scale-110"
                              />
                            </button>
                          ))}

                        </div>
                      </div>

                    </div>

                  </div>
                </article>
              );
            })}

          </div>

          {/* NO PROJECTS FOUND */}

          {projects.length === 0 && (
            <div className="py-20 text-center">
              <h2 className="text-2xl font-bold text-[#0B4EA2]">
                No Projects Found
              </h2>

              <p className="mt-3 text-slate-500">
                Try another search or category.
              </p>
            </div>
          )}

        </div>
      </section>

      {/* FULLSCREEN IMAGE PREVIEW */}

      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project image preview"
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 md:p-10"
        >

          <button
            type="button"
            autoFocus
            aria-label="Close image preview"
            onClick={() => setSelectedImage(null)}
            className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-red-600"
          >
            <X size={26} />
          </button>

          <div
            onClick={(event) =>
              event.stopPropagation()
            }
            className="relative h-[80svh] w-full max-w-7xl"
          >
            <Image
              src={selectedImage}
              alt="Enlarged project photograph"
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

        </div>
      )}
    </>
  );
}
